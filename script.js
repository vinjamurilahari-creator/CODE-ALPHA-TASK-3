mm.Player.tone = Tone;
const generateBtn = document.getElementById("generateBtn");
const playBtn = document.getElementById("playBtn");
const downloadBtn = document.getElementById("downloadBtn");
const statusText = document.getElementById("status");

let player;
let sequence;
generateBtn.addEventListener("click", () => {

  sequence = {
    notes: [],
    totalTime: 0
  };

  let time = 0;

  for (let i = 0; i < 20; i++) {

    const pitch = Math.floor(Math.random() * 20) + 60;

    sequence.notes.push({
      pitch: pitch,
      startTime: time,
      endTime: time + 0.5
    });

    time += 0.5;
  }

  sequence.totalTime = time;

  statusText.innerHTML = "Music Generated Successfully!";
});
playBtn.addEventListener("click", async () => {

  if (!sequence) {
    alert("Generate music first!");
    return;
  }

  try {

    player = new mm.SoundFontPlayer(
      "https://storage.googleapis.com/magentadata/js/soundfonts/sgm_plus"
    );

    await player.resumeContext();

    statusText.innerHTML = "Playing Music...";

    player.start(sequence);

  } catch (error) {

    console.error(error);

    statusText.innerHTML = "Audio Failed!";
  }
})
downloadBtn.addEventListener("click", async () => {

  if (!sequence) {
    alert("Generate music first!");
    return;
  }

  try {

    statusText.innerHTML = "Preparing MIDI Download...";
    const midi = mm.sequenceProtoToMidi(sequence);

    const blob = new Blob(
      [midi],
      { type: "audio/midi" }
    );   
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.style.display = "none";

    link.href = url;

    link.download = "AI_Music.mid";

    document.body.appendChild(link);
    link.click();

    // Cleanup
    window.URL.revokeObjectURL(url);

    statusText.innerHTML = "MIDI Downloaded Successfully!";

  } catch (error) {

    console.error(error);

    statusText.innerHTML = "Download Failed!";
  }
});