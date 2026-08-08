import { Col, Row } from "antd";
import "./App.css";
import GhibliShow from "./Components/GhibliShow";

function App() {

  const ghibliCharacters = [
    { id: 1, name: "Ponyo", role: "Protagonist", ability: "Magic Fish Girl" },
    { id: 2, name: "Totoro", role: "Forest Spirit", ability: "Forest Magic" },
    { id: 3, name: "Chihiro", role: "Protagonist", ability: "Courage" },
    { id: 4, name: "Howl", role: "Protagonist", ability: "Wizardry" },
    { id: 5, name: "Arrietty", role: "Protagonist", ability: "Borrower’s Creativity" },
    { id: 6, name: "Umi Matsuzaki", role: "Protagonist", ability: "Leadership" },
    { id: 7, name: "Shizuku Tsukishima", role: "Protagonist", ability: "Aspiring Writer" },
    { id: 8, name: "Kiki", role: "Protagonist", ability: "Witch’s Flight" },
    { id: 9, name: "Seita", role: "Protagonist", ability: "Protective Brother" },
    { id: 10, name: "Jiji", role: "Companion", ability: "Talking Cat" },
    { id: 11, name: "Sophie", role: "Main Character", ability: "Resilience" },
    { id: 12, name: "Calcifer", role: "Fire Demon", ability: "Flame Magic" },
    { id: 13, name: "No-Face", role: "Spirit", ability: "Mimicry / Absorption" }
  ];

  const ghibliShows = [
    {
      title: "Ponyo",
      genre: "Fantasy, Adventure",
      synopsis: "A magical goldfish girl befriends a boy named Sosuke.",
      main_characters: [ghibliCharacters[0]]
    },
    {
      title: "My Neighbor Totoro",
      genre: "Fantasy",
      synopsis: "Two sisters encounter a gentle forest spirit named Totoro.",
      main_characters: [ghibliCharacters[1]]
    },
    {
      title: "Spirited Away",
      genre: "Fantasy, Adventure",
      synopsis: "Chihiro enters a spirit world and must save her parents.",
      main_characters: [ghibliCharacters[2], ghibliCharacters[12]]
    },
    {
      title: "Howl's Moving Castle",
      genre: "Fantasy, Romance",
      synopsis: "Sophie encounters the wizard Howl and his magical castle.",
      main_characters: [ghibliCharacters[3], ghibliCharacters[10], ghibliCharacters[11]]
    },
    {
      title: "The Secret World of Arrietty",
      genre: "Fantasy",
      synopsis: "Tiny borrowers live secretly beneath human homes.",
      main_characters: [ghibliCharacters[4]]
    },
    {
      title: "From Up on Poppy Hill",
      genre: "Drama, Romance",
      synopsis: "Students rally to save their school clubhouse in 1960s Yokohama.",
      main_characters: [ghibliCharacters[5]]
    },
    {
      title: "Whisper of the Heart",
      genre: "Romance, Coming-of-Age",
      synopsis: "A girl discovers her passion for writing and love.",
      main_characters: [ghibliCharacters[6]]
    },
    {
      title: "Kiki's Delivery Service",
      genre: "Fantasy, Coming-of-Age",
      synopsis: "A young witch starts her delivery service in a new town.",
      main_characters: [ghibliCharacters[7], ghibliCharacters[9]]
    },
    {
      title: "The Wind Rises",
      genre: "Historical Drama",
      synopsis: "Jiro dreams of designing airplanes during wartime Japan.",
      main_characters: [ghibliCharacters[8]]
    },
    {
      title: "Grave of the Fireflies",
      genre: "War Drama",
      synopsis: "Two siblings struggle to survive during WWII.",
      main_characters: [ghibliCharacters[9]]
    }
  ];

  return (
    <div className="App">
      <h1>MY STUDIO GHIBLI FAVES</h1>
      <Row gutter={[16, 16]}>
        {ghibliShows.map((show) => (
          <Col span={12} key={show.title}>
            <GhibliShow {...show} />
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default App;
