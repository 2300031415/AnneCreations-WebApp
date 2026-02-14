let isRefreshing = false;
let failedQueue = [];

export const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) prom.reject(error);
    else prom.resolve(token);
  });
  failedQueue = [];
};

export const addToQueue = () => {
  return new Promise((resolve, reject) => {
    failedQueue.push({ resolve, reject });
  });
};

export const getIsRefreshing = () => isRefreshing;
export const setIsRefreshing = (value) => { isRefreshing = value; };
