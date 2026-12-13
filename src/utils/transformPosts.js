import { createUserMap } from "./createUserMap";

export const transformedPosts = (postsData, usersData, photosData) => {
  if (!postsData || !usersData || !photosData) return [];

  const usersMap = createUserMap(usersData);
  return postsData.map((post) => ({
    title: post.title,
    description: post.body,
    author: usersMap[post.userId]?.name || "Author",
    role: usersMap[post.userId]?.company?.name || "Contributor",
    img: photosData?.photos[post.id]?.url || null,
    id: post.id,
    userId: post.userId,
  }));
};
