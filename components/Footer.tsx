export default function Footer() {
  return (
    <footer className="bg-gray-50 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-xl font-bold text-primary mb-4">Loefie Care & Sport</h3>
            <p className="text-gray-600 mb-4">
              Begeleiding, ondersteuning en sportieve activiteiten voor jongeren en volwassenen in Amsterdam.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Bedrijfsgegevens</h4>
            <div className="text-gray-600 space-y-2">
              <p>Loefie Care & Sport</p>
              <p>Eenmanszaak</p>
              <p className="mt-3">KvK-nummer: 89463773</p>
              <p className="mt-3 text-sm">Branche: Maatschappelijk werk (SBI 88992)</p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Loefie Care & Sport. Alle rechten voorbehouden.</p>
          <p className="mt-2">Laatst bijgewerkt: 13 januari 2026</p>
        </div>
      </div>
    </footer>
  );
}
