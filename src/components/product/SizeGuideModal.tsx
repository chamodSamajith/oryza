import { Modal } from '@/components/common/Modal'

const rows = [
  { size: 'XS', chest: '32-34', waist: '24-26', hip: '34-36' },
  { size: 'S', chest: '34-36', waist: '26-28', hip: '36-38' },
  { size: 'M', chest: '36-38', waist: '28-30', hip: '38-40' },
  { size: 'L', chest: '38-40', waist: '30-32', hip: '40-42' },
  { size: 'XL', chest: '40-42', waist: '32-34', hip: '42-44' },
  { size: '2XL', chest: '42-44', waist: '34-36', hip: '44-46' },
]

export const SizeGuideModal = ({ open, onClose }: { open: boolean; onClose: () => void }) => (
  <Modal open={open} onClose={onClose} title="Size Guide">
    <p className="mb-4 text-xs text-neutral-500">All measurements in inches.</p>
    <table className="w-full text-left text-sm">
      <thead>
        <tr className="border-b border-neutral-200 text-xs uppercase text-neutral-400">
          <th className="py-2">Size</th>
          <th className="py-2">Chest</th>
          <th className="py-2">Waist</th>
          <th className="py-2">Hip</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.size} className="border-b border-neutral-100">
            <td className="py-2 font-medium">{r.size}</td>
            <td className="py-2">{r.chest}</td>
            <td className="py-2">{r.waist}</td>
            <td className="py-2">{r.hip}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </Modal>
)
