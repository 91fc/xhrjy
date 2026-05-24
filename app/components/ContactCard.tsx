import type { Location } from "@/lib/data";

export function ContactCard({ location }: { location: Location }) {
  return (
    <section className="card">
      <h2>{location.city}</h2>
      {location.addresses.map((addr, i) => (
        <p key={i}>{addr}</p>
      ))}
      <p>
        <strong>电话：</strong>
        {location.phones.map((phone, i) => (
          <span key={phone.number}>
            {i > 0 && "，"}
            <a href={`tel:${phone.number}`}>{phone.display}</a>
          </span>
        ))}
      </p>
    </section>
  );
}
