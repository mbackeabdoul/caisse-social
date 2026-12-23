export default function Tableau({ titre, lignes, avecAuteur }) {
  return (
    <section>
      <h2>{titre}</h2>
      {lignes.length === 0 && <p>Aucune cotisation pour le moment.</p>}
      <div className="defile">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              {avecAuteur && <th>Saisi par</th>}
              <th>Membre</th>
              <th>Reçu</th>
              <th>Libellé</th>
              <th>Montant</th>
            </tr>
          </thead>
          <tbody>
            {lignes.map((l) => (
              <tr key={l.id}>
                <td>{new Date(l.date).toLocaleString('fr-FR')}</td>
                {avecAuteur && <td>{l.auteur}</td>}
                <td>{l.membre}</td>
                <td>{l.referenceRecu}</td>
                <td>{l.libelle}</td>
                <td>{l.montant.toLocaleString('fr-FR')} FCFA</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
