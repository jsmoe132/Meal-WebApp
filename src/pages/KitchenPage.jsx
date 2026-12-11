import SuggestionsBanner from '../components/banner/SuggestionsBanner.jsx'
import Kitchen from '../components/kitchen/Kitchen.jsx'
import IngredientSearch from '../components/search/IngredientSearch.jsx'

// URL "/": banner on top, kitchen (big, left) and search (right). Stacks on phones.
export default function KitchenPage() {
  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-6 p-4 sm:p-8">
      <SuggestionsBanner />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Kitchen />
        </div>
        <IngredientSearch />
      </div>
    </main>
  )
}
