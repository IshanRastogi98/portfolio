
export const glass = `
  bg-white/60 dark:bg-zinc-900/55
  backdrop-blur-xl
  border border-black/10 dark:border-white/10
`;

export const glassStrong = `
  bg-white/70 dark:bg-zinc-900/65
  backdrop-blur-2xl
  border border-black/10 dark:border-white/10
`;

export const glassHover = `
  hover:bg-white/70 dark:hover:bg-zinc-900/70
`;

export const cardRadius = "rounded-2xl";
export const inputBox = `w-full
    rounded-xl
    bg-white/70 dark:bg-zinc-900/60
    border border-black/10 dark:border-white/10
    px-4 py-3
    text-base md:text-sm
    placeholder:text-zinc-400
    focus:outline-none
    focus:ring-2 focus:ring-indigo-500
    focus:border-transparent
    transition`

export const genericBtn = `
  inline-flex gap-3 items-center justify-center
  rounded-xl
  px-4 py-2
  text-sm font-medium
  min-h-[44px] sm:min-h-[40px]
  touch-manipulation

  bg-white/60 dark:bg-zinc-900/60
  backdrop-blur
  border border-black/10 dark:border-white/10

  text-zinc-700 dark:text-zinc-200

  shadow-sm

  cursor-pointer

  transition-all duration-200 ease-out
  hover:bg-white/70 dark:hover:bg-zinc-900/80
  hover:text-gray-700 dark:hover:text-white/70
  hover:shadow-md

  active:shadow-sm
  active:bg-white/70 dark:active:bg-zinc-900/90

  focus:outline-none
  focus-visible:ring-2 focus-visible:ring-indigo-500
  focus-visible:ring-offset-2
  focus-visible:ring-offset-white dark:focus-visible:ring-offset-zinc-900

  disabled:opacity-50
  disabled:pointer-events-none
`;

export const primaryBtn = `
  inline-flex gap-3 items-center justify-center
  rounded-xl
  px-4 py-2
  text-sm font-medium
  min-h-[44px] sm:min-h-[40px]
  touch-manipulation

  bg-indigo-600 dark:bg-indigo-500
  text-white
  
  border border-transparent
  
  shadow-sm shadow-indigo-500/20

  cursor-pointer

  transition-all duration-200 ease-out
  hover:bg-indigo-700 dark:hover:bg-indigo-400
  hover:shadow-md hover:shadow-indigo-500/30

  active:shadow-sm
  active:bg-indigo-800 dark:active:bg-indigo-600

  focus:outline-none
  focus-visible:ring-2 focus-visible:ring-indigo-500
  focus-visible:ring-offset-2
  focus-visible:ring-offset-white dark:focus-visible:ring-offset-zinc-900

  disabled:opacity-50
  disabled:pointer-events-none
`;
export const dangerBtn = `
  inline-flex gap-3 items-center justify-center
  rounded-xl
  px-4 py-2
  text-sm font-medium
  min-h-[44px] sm:min-h-[40px]
  touch-manipulation

  bg-red-600 dark:bg-red-500
  text-white

  border border-transparent

  shadow-sm shadow-red-500/20

  cursor-pointer

  transition-all duration-200 ease-out
  hover:bg-red-700 dark:hover:bg-red-400
  hover:shadow-md hover:shadow-red-500/30

  active:shadow-sm
  active:bg-red-800 dark:active:bg-red-600

  focus:outline-none
  focus-visible:ring-2 focus-visible:ring-red-500
  focus-visible:ring-offset-2
  focus-visible:ring-offset-white dark:focus-visible:ring-offset-zinc-900

  disabled:opacity-50
  disabled:pointer-events-none
`;
