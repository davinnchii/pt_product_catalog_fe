// CRA inlines REACT_APP_* variables at build time.
declare const process: {
  env: {
    REACT_APP_API_URL?: string;
  };
};
