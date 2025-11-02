

const users = [
  { name: "koech", age: 16, city: "nairobi" },
  { name: "layla", age: 3, city: "houston" },
  { name: "coredt", age: 38, city: "nakuru" }
];

export default function Users() {
  return (
    <>
      <ul>
        {users.map(user => (
          <li key={user.name}>
            {user.name} — {user.age} — {user.city}
          </li>
        ))}
      </ul>
    </>
  );
}
