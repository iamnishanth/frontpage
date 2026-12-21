// The post list column. On mobile it hides while a post (or its loading
// skeleton) is open, using CSS only: reading the URL here would block the
// prerendered shell, because the post id is only known at request time.
export const PostsWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col w-full lg:w-1/2 lg:max-w-2xl border-r border-input group-has-[[data-post-open]]/posts:max-lg:hidden">
      {children}
    </div>
  );
};
