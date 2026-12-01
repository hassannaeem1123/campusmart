type MyProfileProps = {
    name: string;
    department: string;
    email: string;
    bio: string;
  };
  
  export function MyProfile({ name, department, email, bio }: MyProfileProps) {
    return (
      <section>
        <h2>{name}</h2>
        <p>{department}</p>
        <p>{email}</p>
        <p>{bio}</p>
      </section>
    );
  }