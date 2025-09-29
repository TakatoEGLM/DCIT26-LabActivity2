function Profile1() {
  return (
    <img
      src="https://i.redd.it/wqiml59f50ob1.jpg"
      alt="Elysia"
    />
  );
}

function Profile2() {
  return (
    <img
      src="https://i.redd.it/rw4ro3zchjpd1.jpeg"
      alt="Elysia"
    />
  );
}

function Paragraph1() {
  return (
    <p>Yep, this elf is looking for u with a smug face.</p>
  )
}

function Paragraph2() {
  return (
    <p>She is beautiful, isn't she?.</p>
  )
}

export default function Gallery() {
  return (
    <section>
      <h1>MISS PINK ELF!!</h1>
      <Profile1 />
      <Paragraph1 />
      <Profile2 />
      <Paragraph2 />
    </section>
  );
}
