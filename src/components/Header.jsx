import SosButton  from "./SosButton";
export function Header() {
  return (
  <div>
      <div>
        <div>Logo</div>
        <div>Settings</div>
      </div>
      <div>
        <SosButton />
      </div>
      <div>Live Location</div>
      <div>Emergency Contacts</div>
    </div>
  );
}