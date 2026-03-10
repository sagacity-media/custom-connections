import { ComponentPropsWithoutRef } from "react";

type WordTileProps = ComponentPropsWithoutRef<"button"> & { selected: boolean };

export function WordTile({ selected, ...props }: WordTileProps) {
  return (
    <button
      className={`${selected ? "bg-stone-600 text-stone-50" : "bg-stone-200"} aspect-square break-words rounded-md p-1 text-center text-sm font-semibold uppercase leading-none transition active:scale-95 sm:aspect-auto sm:py-6 sm:text-base`}
      {...props}
    />
  );
}
