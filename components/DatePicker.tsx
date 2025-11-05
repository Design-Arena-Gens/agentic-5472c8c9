"use client";

export function DatePicker({ value, onChange }: { value?: string | null; onChange: (val: string) => void }) {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  const minDate = `${yyyy}-${mm}-${dd}`;

  return (
    <div className="section">
      <h3 style={{ marginTop: 0 }}>Choose delivery date</h3>
      <input
        className="input"
        type="date"
        min={minDate}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
      />
      <p className="small" style={{ marginTop: 6 }}>Your selection is saved on this device.</p>
    </div>
  );
}
