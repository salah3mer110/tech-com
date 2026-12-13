export const createUserMap = (users = []) => {
  const map = {};
  users.forEach((user) => {
    map[user.id] = user;
  });
  return map;
};
