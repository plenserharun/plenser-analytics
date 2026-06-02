const facebookPosts = [
  {
    id: 1,
    title: "Steam Boiler Installation",
    reactions: 92,
    comments: 14,
    shares: 7,
    date: "2026-05-28",
  },

  {
    id: 2,
    title: "Biomedical Waste Incinerator",
    reactions: 67,
    comments: 11,
    shares: 4,
    date: "2026-05-27",
  },

  {
    id: 3,
    title: "Industrial Heating Project",
    reactions: 51,
    comments: 9,
    shares: 3,
    date: "2026-05-26",
  },
];

export async function GET() {

  const totalReactions =
    facebookPosts.reduce(
      (acc, post) =>
        acc + post.reactions,
      0
    );

  const totalComments =
    facebookPosts.reduce(
      (acc, post) =>
        acc + post.comments,
      0
    );

  const totalShares =
    facebookPosts.reduce(
      (acc, post) =>
        acc + post.shares,
      0
    );

  return Response.json({

    totalPosts:
      facebookPosts.length,

    totalReactions,

    totalComments,

    totalShares,

    posts:
      facebookPosts,

  });
}