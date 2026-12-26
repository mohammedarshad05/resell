/** Shared Resell two-square mark + wordmark used in Navbar and AuthModal. */
export default function BrandMark() {
  return (
    <>
      <span className="relative flex h-5 w-5 items-center justify-center">
        <span className="absolute left-0 top-1 h-3 w-3 rounded-[3px] bg-[#148c58]" />
        <span className="absolute bottom-0 right-0 h-3 w-3 rounded-[3px] bg-[#8ddbb2]" />
      </span>
      <span>resell</span>
    </>
  );
}
