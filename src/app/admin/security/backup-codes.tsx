export function BackupCodes({ codes }: { codes: string[] }) {
  return (
    <>
      <p>
        Save these backup codes. Each one works once if you lose your phone.
        They are not shown again.
      </p>
      <ul className="grid grid-cols-2 gap-x-6 font-mono">
        {codes.map((code) => (
          <li key={code}>{code}</li>
        ))}
      </ul>
    </>
  );
}
