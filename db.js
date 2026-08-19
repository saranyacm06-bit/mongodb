const config = {
  appName: "Todo App",

  api: {
    baseURL: "http://localhost:3000/api",
    timeout: 5000,
  },

  todo: {
    defaultPriority: "medium",
    priorities: ["low", "medium", "high"],
    statuses: ["pending", "completed"],
  },

  storage: {
    key: "todos",
  },
};

export default config;









































































































