document.addEventListener("DOMContentLoaded", () => {
  // ---------- Data (10 items) WITH images for live results ----------
  const butterflies = [
    {
      scientific: "Danaus plexippus",
      common: "Monarch",
      description:
        `3 1/2-4" (89-102 mm). Very large, with FW long and drawn out. Above, bright, burnt-orange with black veins and black margins sprinkled with white dots; FW tip broadly black interrupted by larger white and orange spots. Below, paler, duskier orange. 1 black spot appears between HW cell and margin on male above and below. Female darker with black veins smudged.`,
      images: [
        "leedsbutterfly/images/0010001.jpg",
        "leedsbutterfly/images/0010002.jpg",
        "leedsbutterfly/images/0010006.jpg",
        "leedsbutterfly/images/0010004.jpg",
      ],
    },
    {
      scientific: "Heliconius charitonius",
      common: "Zebra Longwing",
      description:
        `3-3 3/8" (76-78 mm). Wings long and narrow. Jet-black above, banded with lemon-yellow (sometimes pale yellow). Beneath similar; bases of wings have crimson spots.`,
      images: [
        "leedsbutterfly/images/0020003.jpg",
        "leedsbutterfly/images/0020004.jpg",
        "leedsbutterfly/images/0020008.jpg",
        "leedsbutterfly/images/0020015.jpg",
      ],
    },
    {
      scientific: "Heliconius erato",
      common: "Crimson-patched Longwing",
      description:
        `3-3 3/8" (76-86 mm). Wings long, narrow, and rounded. Black above, crossed on FW by broad crimson patch, and on HW by narrow yellow line. Below, similar but red is pinkish and HW has less yellow.`,
      images: [
        "leedsbutterfly/images/0030001.jpg",
        "leedsbutterfly/images/0030002.jpg",
        "leedsbutterfly/images/0030003.jpg",
        "leedsbutterfly/images/0030004.jpg",
      ],
    },
    {
      scientific: "Junonia coenia",
      common: "Common Buckeye",
      description:
        `2-2 1/2" (51-63 mm). Wings scalloped and rounded except at drawn-out FW tip. Highly variable. Above, tawny-brown to dark brown; 2 orange bars in FW cell, orange submarginal band on HW, white band diagonally crossing FW. 2 bright eyespots on each wing above: on FW, 1 very small near tip and 1 large eyespot in white FW bar; on HW, 1 large eyespot near upper margin and 1 small eyespot below it.`,
      images: [
        "leedsbutterfly/images/0040001.jpg",
        "leedsbutterfly/images/0040002.jpg",
        "leedsbutterfly/images/0040003.jpg",
        "leedsbutterfly/images/0040009.jpg",
      ],
    },
    {
      scientific: "Lycaena phlaeas",
      common: "American Copper",
      description:
        `7/8-1 1/8" (22-28 mm). Above, FW bright copper or brass-colored with dark spots and margin; HW dark brown with copper margin. Undersides mostly grayish with black dots; FW has some orange, HW has prominent submarginal orange band.`,
      images: [
        "leedsbutterfly/images/0050001.jpg",
        "leedsbutterfly/images/0050002.jpg",
        "leedsbutterfly/images/0050004.jpg",
        "leedsbutterfly/images/0050005.jpg",
      ],
    },
    {
      scientific: "Nymphalis antiopa",
      common: "Mourning Cloak",
      description:
        `2 7/8-3 3/8" (73-86 mm). Large. Wing margins ragged. Dark with pale margins. Above, rich brownish-maroon, iridescent at close range, with ragged, cream-yellow band, bordered inwardly by brilliant blue spots all along both wings. Below, striated, ash-black with row of blue-green to blue-gray chevrons just inside dirty yellow border.`,
      images: [
        "leedsbutterfly/images/0060007.jpg",
        "leedsbutterfly/images/0060009.jpg",
        "leedsbutterfly/images/0060021.jpg",
        "leedsbutterfly/images/0060023.jpg",
      ],
    },
    {
      scientific: "Papilio cresphontes",
      common: "Giant Swallowtail",
      description:
        `3 3/8-5 1/2" (86-140 mm). Very large. Long, dark, spoon-shaped tails have yellow center. Dark brownish-black above with 2 broad bands of yellow spots converging at tip of FW. Orange spot at corner of HW flanked by blue spot above; both recur below, but blue continuing in chevrons across underwing, which also has orange patch.`,
      images: [
        "leedsbutterfly/images/0070001.jpg",
        "leedsbutterfly/images/0070005.jpg",
        "leedsbutterfly/images/0070003.jpg",
        "leedsbutterfly/images/0070004.jpg",
      ],
    },
    {
      scientific: "Pieris rapae",
      common: "Cabbage White",
      description:
        `1 1/4-1 7/8" (32-48 mm). Milk-white above with charcoal FW tips, black submarginal sex spots on FW (1 on male, 2 on female) and on HW costa. Below, FW tip and HW pale to bright mustard-yellow, speckled with grayish spots and black FW spots.`,
      images: [
        "leedsbutterfly/images/0080001.jpg",
        "leedsbutterfly/images/0080002.jpg",
        "leedsbutterfly/images/0080003.jpg",
        "leedsbutterfly/images/0080004.jpg",
      ],
    },
    {
      scientific: "Vanessa atalanta",
      common: "Red Admiral",
      description:
        `1 3/4-2 1/4" (44-57 mm). FW tip extended, clipped. Above, black with orange-red to vermilion bars across FW and on HW border. Below, mottled black, brown, and blue with pink bar on FW. White spots at FW tip above and below, bright blue patch on lower HW angle above and below.`,
      images: [
        "leedsbutterfly/images/0090001.jpg",
        "leedsbutterfly/images/0090006.jpg",
        "leedsbutterfly/images/0090010.jpg",
        "leedsbutterfly/images/0090011.jpg",
      ],
    },
    {
      scientific: "Vanessa cardui",
      common: "Painted Lady",
      description:
        `2-2 1/4" (51-57 mm). FW tip extended slightly, rounded. Above, salmon-orange with black blotches, black-patterned margins, and broadly black FW tips with clear white spots; outer HW crossed by small black-rimmed blue spots. Below, FW dominantly rose-pink with olive, black, and white pattern; HW has small blue spots on olive background with white webwork.`,
      images: [
        "leedsbutterfly/images/0100003.jpg",
        "leedsbutterfly/images/0100005.jpg",
        "leedsbutterfly/images/0100006.jpg",
        "leedsbutterfly/images/0100008.jpg",
      ],
    },
  ];

  
  const q = document.getElementById("q");
  const searchBtn = document.getElementById("searchBtn");
  const mount = document.getElementById("liveResultsMount");
  const typeBoxes = Array.from(document.querySelectorAll('input[name="type"]'));

  // ---------- Validation helpers ----------
  const isValidStrict = (s) => /^[A-Za-z]{1,20}$/.test(s); // button/Enter
  const isValidLoose  = (s) => /^[A-Za-z]{0,20}$/.test(s); // live typing
  const genusOf = (sci) => sci.split(" ")[0];

  // ----------Keep Lab 1 fuction: Search button/Enter  ----------
  function doSearch() {
    const raw = q.value.trim();
    if (!isValidStrict(raw)) {
      alert("Please enter up to 20 letters (A–Z only).");
      return;
    }
    const query = raw.toLowerCase();
    const matches = butterflies
      .filter(b =>
        b.common.toLowerCase().includes(query) ||
        b.description.toLowerCase().includes(query)
      )
      .slice(0, 5);

    alert(matches.length ? matches.map(m => m.common).join(", ") : "No matches.");
  }
  searchBtn.addEventListener("click", doSearch);
  q.addEventListener("keydown", (e) => { if (e.key === "Enter") doSearch(); });

  // ----------Add Lab 2 fuction: live results  ----------
  function currentMatches() {
    const raw = q.value.trim();
    if (!isValidLoose(raw)) return [];
    const query = raw.toLowerCase();

    const allowed = new Set(typeBoxes.filter(cb => cb.checked).map(cb => cb.value));

    return butterflies.filter(b => {
      if (!allowed.has(genusOf(b.scientific))) return false;
      if (!query) return false; // empty -> hide live block
      return (
        b.common.toLowerCase().includes(query) ||
        b.scientific.toLowerCase().includes(query) ||
        b.description.toLowerCase().includes(query)
      );
    });
  }

  function renderLive(items) {
    // Clear previous render
    while (mount.firstChild) mount.removeChild(mount.firstChild);
    // Hide when query empty
    if (!q.value.trim()) return;

    const section = document.createElement("section");
    section.className = "live-results";
    section.setAttribute("aria-labelledby", "results-heading");

    const h2 = document.createElement("h2");
    h2.id = "results-heading";
    h2.textContent = `Search Results (${items.length})`;
    section.appendChild(h2);

    const ul = document.createElement("ul");
    ul.className = "results-list";
    section.appendChild(ul);

    items.forEach(b => {
      const li = document.createElement("li");
      li.className = "result-card";

      const sci = document.createElement("p");
      sci.appendChild(document.createTextNode("Scientific name: "));
      const em = document.createElement("em");
      em.textContent = b.scientific;
      sci.appendChild(em);

      const com = document.createElement("p");
      com.textContent = `Common name: ${b.common}`;

      const desc = document.createElement("p");
      desc.textContent = b.description;

      const grid = document.createElement("div");
      grid.className = "photos";
      (b.images || []).slice(0, 4).forEach(src => {
        const img = document.createElement("img");
        img.src = src;
        img.alt = `${b.common} photo`;
        grid.appendChild(img);
      });

      li.appendChild(sci);
      li.appendChild(com);
      li.appendChild(desc);
      li.appendChild(grid);
      ul.appendChild(li);
    });

    mount.appendChild(section);
  }

  function updateLive() {
    renderLive(currentMatches());
  }

  q.addEventListener("input", updateLive);
  typeBoxes.forEach(cb => cb.addEventListener("change", updateLive));
});
