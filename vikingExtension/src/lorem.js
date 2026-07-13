const paragraphs = [
  "Fjorde lagen still unter dem Blick von Odin, dessen Raben die Welt durchstreiften und Geheimnisse sammelten. Neben ihm donnerte Thor über die Himmel, während ferne Blitze wie Hammerschläge durch die Wolken zuckten. Die Krieger auf den Drachenbooten murmelten Gebete, hoffend, in den Hallen von Valhalla aufgenommen zu werden.",
  "Im goldenen Glanz von Asgard wandelte Frigg zwischen Schicksal und Weisheit, während Loki im Schatten lauerte und seine Listen spann. Kein Eid war sicher vor seinem Lächeln, kein Plan frei von seinem Einfluss. Selbst die Götter misstrauten dem Flüstern, das wie Rauch durch ihre Hallen zog.",
  "Fern von den Göttern durchstreifte Freyja die Schlachtfelder, wählte die Gefallenen mit stillem Blick und führte sie in ihre eigenen Hallen. Ihr Bruder Freyr brachte Fruchtbarkeit und Frieden, doch selbst seine Gaben konnten das unausweichliche Schicksal nicht wenden, das über allem lag.",
  "Unter den Wurzeln von Yggdrasil webten die Nornen die Zeit, während Hel über die Schattenreiche wachte. Die Seelen, die nicht im Kampf gefallen waren, fanden ihren Weg in ihre kalten Hallen, fern von Ruhm und Liedern, doch nicht frei von Bedeutung.",
  "Wenn der Himmel brannte und das Ende nahte, sprach man vom kommenden Ragnarök, in dem selbst Tyr und Heimdall ihr Schicksal erfüllen würden. Hörner würden erklingen, Welten würden fallen, und das Meer würde die Erde verschlingen.",
  "Doch selbst nach dem Untergang, so erzählten die Skalden, würde neues Leben entstehen. Die Sonne würde erneut aufgehen, und die Namen der Götter würden weitergetragen werden — geflüstert im Wind, geschnitzt in Stein und erinnert in den Geschichten der Menschen.",
];

function generateLorem(paragraphAmount = 5) {
  let result = [];

  for (let i = 0; i < paragraphAmount; i++) {
    result.push(paragraphs[Math.floor(Math.random() * paragraphs.length)]);
  }

  result = translateToNorse(result.join("\n\n"));

  return result;
}
