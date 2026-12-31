function BlogAuthorInfo({ image, name }) {
  return (
    <div className="flex w-fit max-w-full items-center gap-3 rounded-2xl bg-white p-3 shadow-md">
      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl">
        <img
          className="h-full w-full object-cover"
          src={image}
          alt={name}
        />
      </div>

      <p className="break-words text-sm font-bold text-[#263238] sm:text-base">
        {name}
      </p>
    </div>
  );
}

export default BlogAuthorInfo