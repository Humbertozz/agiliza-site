import { formatBedrooms, formatCount, formatCurrency } from '../../domain/format.ts'
import { KIND_LABEL, type Unit } from '../../domain/types.ts'

interface UnitTableProps {
  units: readonly Unit[]
  selectedId: string
  onSelect: (unitId: string) => void
}

export function UnitTable({ units, selectedId, onSelect }: UnitTableProps) {
  return (
    <div className="table-wrap">
      <table className="unit-table">
        <caption>Plantas e valores ilustrativos</caption>
        <thead>
          <tr>
            <th scope="col">
              <span className="sr-only">Simular</span>
            </th>
            <th scope="col">Planta</th>
            <th scope="col">Tipo</th>
            <th scope="col">Área</th>
            <th scope="col">Dormitórios</th>
            <th scope="col">Vagas</th>
            <th scope="col">Disponíveis</th>
            <th scope="col">Preço</th>
          </tr>
        </thead>
        <tbody>
          {units.map((unit) => (
            <tr key={unit.id} className={unit.id === selectedId ? 'is-selected' : undefined}>
              <td>
                <input
                  type="radio"
                  name="planta-simulada"
                  checked={unit.id === selectedId}
                  onChange={() => onSelect(unit.id)}
                  aria-label={`Simular ${unit.label}`}
                />
              </td>
              <th scope="row">{unit.label}</th>
              <td>{KIND_LABEL[unit.kind]}</td>
              <td>{unit.area} m²</td>
              <td>{formatBedrooms(unit)}</td>
              <td>{formatCount(unit.parking, 'vaga', 'vagas')}</td>
              <td>{unit.available}</td>
              <td>{formatCurrency(unit.price)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
