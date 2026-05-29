/**
 * HTTP client for NPW_API_BASE. Loads after npw-config.js.
 */
(function (global) {
  var TOKEN_KEY = "npw_api_token";

  function baseUrl() {
    var b = global.NPW_API_BASE;
    return typeof b === "string" ? b.replace(/\/$/, "") : "";
  }

  function enabled() {
    return baseUrl().length > 0;
  }

  function getBearerToken() {
    return (
      global.sessionStorage.getItem(TOKEN_KEY) ||
      global.localStorage.getItem(TOKEN_KEY) ||
      ""
    );
  }

  function request(method, path, body) {
    var url = baseUrl() + path;
    var headers = {};
    var token = getBearerToken();
    if (token) {
      headers.Authorization = "Bearer " + token;
    }
    var opts = {
      method: method,
      credentials: "include",
      headers: headers,
    };
    if (body !== undefined && body !== null && method !== "GET" && method !== "HEAD") {
      headers["Content-Type"] = "application/json";
      opts.body = JSON.stringify(body);
    }
    return fetch(url, opts).then(function (res) {
      return res.text().then(function (text) {
        var json = null;
        if (text) {
          try {
            json = JSON.parse(text);
          } catch (e) {
            json = null;
          }
        }
        if (!res.ok) {
          var msg =
            (json && (json.error || json.message)) ||
            text ||
            res.statusText ||
            "Request failed";
          var err = new Error(typeof msg === "string" ? msg : "Request failed");
          err.status = res.status;
          throw err;
        }
        return json;
      });
    });
  }

  global.NPWApi = {
    enabled: enabled,
    baseUrl: baseUrl,
    getBearerToken: getBearerToken,
    TOKEN_KEY: TOKEN_KEY,
    get: function (path) {
      return request("GET", path);
    },
    post: function (path, body) {
      return request("POST", path, body);
    },
    put: function (path, body) {
      return request("PUT", path, body);
    },
    patch: function (path, body) {
      return request("PATCH", path, body);
    },
    delete: function (path) {
      return request("DELETE", path);
    },
  };
})(typeof window !== "undefined" ? window : this);
