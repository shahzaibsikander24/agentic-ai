import { Button } from "@/components/ui/Button";

interface SearchBarProps {
  defaultValue?: string;
}

export function SearchBar({ defaultValue = "" }: SearchBarProps) {
  return (
    <form action="/search" method="get" className="flex flex-col gap-2 sm:flex-row">
      <label htmlFor="dish-search" className="sr-only">
        Search dishes
      </label>
      <input
        id="dish-search"
        name="q"
        type="search"
        defaultValue={defaultValue}
        placeholder="Search pizza, salad, lemonade..."
        className="min-h-11 w-full rounded-lg border border-stone-300 bg-white px-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
      />
      <Button type="submit">Search</Button>
    </form>
  );
}
