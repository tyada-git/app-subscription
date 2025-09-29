const imageOptimizedUrl = (url: string) => {
  if (!url) return "/vercel.svg";

  return "https://placehold.co/600x400";
  //   `/uploads/${url}`;
};

export default imageOptimizedUrl;
