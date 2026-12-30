const fetch = require('node-fetch');
const HttpsProxyAgent = require('https-proxy-agent');
const { URL } = require('url');

function getEnv(name, allowUpperCase = true) {
  if (Object.prototype.hasOwnProperty.call(process.env, name)) {
    return process.env[name] || undefined;
  }
  if (allowUpperCase) {
    const upper = process.env[name.toUpperCase()];
    if (upper) {
      return upper;
    }
  }
  return undefined;
}

function getNoProxyEnv() {
  if (Object.prototype.hasOwnProperty.call(process.env, 'no_proxy')) {
    return process.env.no_proxy || undefined;
  }
  const upper = process.env.NO_PROXY;
  return upper || undefined;
}

function splitHostPort(value) {
  if (value.indexOf('[') === 0) {
    const end = value.indexOf(']');
    if (end === -1) {
      return { host: value };
    }
    const host = value.slice(1, end);
    const rest = value.slice(end + 1);
    if (rest.indexOf(':') === 0) {
      const port = rest.slice(1);
      if (/^\d+$/.test(port)) {
        return { host, port: String(Number(port)) };
      }
    }
    return { host };
  }
  const firstColon = value.indexOf(':');
  if (firstColon !== -1 && value.indexOf(':', firstColon + 1) === -1) {
    const port = value.slice(firstColon + 1);
    if (/^\d+$/.test(port)) {
      return { host: value.slice(0, firstColon), port: String(Number(port)) };
    }
    return { host: value.slice(0, firstColon) };
  }
  return { host: value };
}

function parseIPv4(ip) {
  const parts = ip.split('.');
  if (parts.length !== 4) {
    return undefined;
  }
  let value = 0;
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) {
      return undefined;
    }
    const num = Number(part);
    if (num > 255) {
      return undefined;
    }
    value = value * 256 + num;
  }
  return value;
}

function matchIPv4Cidr(host, cidr) {
  const parts = cidr.split('/');
  if (parts.length !== 2 || !/^\d{1,2}$/.test(parts[1])) {
    return false;
  }
  const prefix = Number(parts[1]);
  if (prefix > 32) {
    return false;
  }
  const hostValue = parseIPv4(host);
  const networkValue = parseIPv4(parts[0]);
  if (hostValue === undefined || networkValue === undefined) {
    return false;
  }
  if (prefix === 0) {
    return true;
  }
  const blockSize = Math.pow(2, 32 - prefix);
  return Math.floor(hostValue / blockSize) === Math.floor(networkValue / blockSize);
}

function matchNoProxyEntry(hostname, port, entry) {
  const normalizedHost = splitHostPort(hostname).host.toLowerCase();
  const normalizedEntry = entry.trim().toLowerCase();
  if (!normalizedEntry) {
    return false;
  }
  if (normalizedEntry === '*') {
    return true;
  }
  if (normalizedEntry.indexOf('/') !== -1) {
    return matchIPv4Cidr(normalizedHost, normalizedEntry);
  }
  const parsedEntry = splitHostPort(normalizedEntry);
  if (parsedEntry.port && parsedEntry.port !== port) {
    return false;
  }
  const bareEntry = parsedEntry.host.replace(/^\.+/, '');
  if (!bareEntry) {
    return false;
  }
  return normalizedHost === bareEntry || normalizedHost.endsWith('.' + bareEntry);
}

function isNoProxyBypassed(url) {
  const noProxy = getNoProxyEnv();
  if (!noProxy) {
    return false;
  }
  let defaultPort;
  if (url.protocol === 'http:') {
    defaultPort = '80';
  } else if (url.protocol === 'https:') {
    defaultPort = '443';
  }
  const port = url.port || defaultPort;
  const entries = noProxy.split(',');
  for (const entry of entries) {
    if (matchNoProxyEntry(url.hostname, port, entry)) {
      return true;
    }
  }
  return false;
}

function isExplicitlyDisabled(name) {
  return Object.prototype.hasOwnProperty.call(process.env, name) && !process.env[name];
}

function normalizeProxy(proxy) {
  if (!proxy) {
    return undefined;
  }
  const value = proxy.trim();
  if (!value) {
    return undefined;
  }
  try {
    const parsed = new URL(value);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return undefined;
    }
    if (!parsed.hostname) {
      return undefined;
    }
    return value;
  } catch (e) {
    return undefined;
  }
}

function getEnvProxy(url) {
  if (isNoProxyBypassed(url)) {
    return undefined;
  }
  const scheme = url.protocol.replace(/:$/, '').toLowerCase();
  if (scheme === 'http') {
    if (isExplicitlyDisabled('http_proxy')) {
      return undefined;
    }
    const isCgi = process.env.REQUEST_METHOD !== undefined;
    const proxy = normalizeProxy(getEnv('http_proxy', !isCgi));
    if (proxy) {
      return proxy;
    }
  } else if (scheme === 'https') {
    if (isExplicitlyDisabled('https_proxy')) {
      return undefined;
    }
    const proxy = normalizeProxy(getEnv('https_proxy'));
    if (proxy) {
      return proxy;
    }
  }
  const allProxy = normalizeProxy(getEnv('all_proxy'));
  if (allProxy) {
    return allProxy;
  }
  if (scheme === 'https') {
    return normalizeProxy(process.env.http_proxy);
  }
  return undefined;
}

module.exports = (url, options) => {
  const instanceOptions = options || {};

  if (!instanceOptions.agent) {
    let proxy = instanceOptions.proxy;
    if (!proxy) {
      try {
        proxy = getEnvProxy(new URL(url));
      } catch (e) {
        proxy = undefined;
      }
    }
    if (proxy) {
      instanceOptions.agent = new HttpsProxyAgent(proxy);
    }
  }

  return fetch(url, instanceOptions);
};
