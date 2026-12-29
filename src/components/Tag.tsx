export function Tag({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex h-6 items-center whitespace-nowrap rounded-full px-1.5 text-[length:calc(11*var(--u))] ${
        dark ? "bg-[#171819bf] text-white shadow-[inset_0_0_0_1px_#ffffff1a]" : "bg-tag text-body shadow-[inset_0_0_0_.5px_#0000000d]"
      }`}
    >
      {children}
    </span>
  );
}
