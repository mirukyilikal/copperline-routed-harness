printf 'a,17\nb,25\nc,31\n' > items.csv
for M in "google gemini-4-hydrogen" "openrouter nvidia/nemotron-3-ultra-550b-a55b:free"; do
  set -- $M
  echo "== $1 $2"
  timeout 180 pi --mode json --no-session --provider $1 --model $2 \
    -p "Read items.csv with a tool, then reply with the sum of the numbers." > out.jsonl 2> err.txt
  echo "exit $?"; tail -5 err.txt
  node -e 'for (const l of require("fs").readFileSync("out.jsonl","utf8").split("\n")) { try { const e=JSON.parse(l), m=e.message; if (e.type==="message_end" && m.role==="assistant") console.log(m.stopReason, JSON.stringify(m.usage), m.errorMessage||"", m.content.filter(c=>c.type==="text").map(c=>c.text).join("")) } catch {} }'
done
