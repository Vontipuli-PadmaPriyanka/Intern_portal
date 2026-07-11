const defaultUsers = {
  student: [
    {
      id: 1,
      name: "Rahul",
      email: "rahul@gmail.com",
      password: "12345",
    },
  ],
  recruiter: [
    {
      id: 1,
      company: "Infosys",
      email: "infosys@gmail.com",
      password: "12345",
    },
  ],
  admin: [
    {
      id: 1,
      email: "admin@internportal.com",
      password: "admin123",
    },
  ],
};

export function initializeLocalStorage() {
  Object.entries(defaultUsers).forEach(([key, users]) => {
    const existing = localStorage.getItem(key);

    if (!existing) {
      localStorage.setItem(key, JSON.stringify(users));
      return;
    }

    try {
      const parsed = JSON.parse(existing);

      if (!Array.isArray(parsed) || parsed.length === 0) {
        localStorage.setItem(key, JSON.stringify(users));
        return;
      }

      if (key === "admin") {
        const hasAdmin = parsed.some(
          (user) => user.email === "admin@internportal.com"
        );

        if (!hasAdmin) {
          const mergedUsers = [
            ...parsed,
            ...users.filter(
              (user) => !parsed.some((item) => item.email === user.email)
            ),
          ];
          localStorage.setItem(key, JSON.stringify(mergedUsers));
        }
      }
    } catch {
      localStorage.setItem(key, JSON.stringify(users));
    }
  });
}

initializeLocalStorage();