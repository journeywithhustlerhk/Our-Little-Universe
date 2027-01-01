// Edit all your words here. Text in [BRACKETS] is still unfinished.
const letter = () => ({heading:"[ADD YOUR OWN LETTER HEADING]", body:"[ADD YOUR OWN LETTER HERE]", date:"[ADD DATE]", signature:"[ADD YOUR SIGNATURE]", music:null});
window.CONTENT = {
  title: "Our Little Universe",
  welcome: "[ADD YOUR OWN WELCOME LINE]",
  totalPhotos: 45,               // 39 to 45
  captions: { /* 1: "your caption" */ },
  // Order: introduction, letters 1-6, final letter
  letters: Array.from({length:8}, letter),
  // Put files in music/ and list them: {title:"", artist:"", file:"music/song.mp3"}
  tracks: [],
  defaultMusic: 0                // track position, starting at 0
  // Each letter's "music" is a track position, or null to keep what is playing.
};
