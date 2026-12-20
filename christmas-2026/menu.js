// The Christmas 2026 lunch menu. Edit this file to change dishes, who's making them,
// the prep plan, or the shopping list. The whole page is built from it.
//
// This is a DRAFT: a classic Christmas lunch to start from. Every dish is unclaimed
// (who: null) until people sign up — set `who` to a key from COOKS to claim one.
//
// Dish fields:
//   who:          a key from COOKS below, or null if nobody has claimed it yet.
//   request:      optional — whose request the dish is, shown as a little star tag.
//   bringing:     true if the person is bringing it already made.
//   addon:        true for toppings/extras shown as a dashed row under a course.
//   feature:      true to show the dish as the big card.
//   note:         optional short line shown under the name.
//   tasks:        game plan tickets — { day, text } (day is a key from DAYS).
//                 A task is assigned to the dish's cook unless it sets its own `who`
//                 (null = nobody yet). `title` overrides the ticket heading.
//   ingredients:  shopping list lines — { item, amount, aisle } (aisle is a key from AISLES).
//                 Same item across dishes gets combined into one line. Also shown in the
//                 recipe panel when you tap the dish.
//   recipe:       list of steps shown in the recipe panel. Leave it out and the panel
//                 says "Incoming".
//   meta:         optional line under the dish name in the panel (serves, pan size).
//   source:       optional { label, url } — link to the original recipe, shown in the panel.
//   maybe:        true if it's not decided yet. The cook's tag gets a dotted outline, and the
//                 dish is left out of the dish counts (it shows as "N maybe" instead).
//   prep:         optional cook key for someone who buys + preps a dish that another cook
//                 finishes. Their tag shows as "· preps" next to the main one.
//   shop:         false to keep this dish's ingredients off the shopping list
//                 (e.g. someone else is making it and buying their own groceries).

// The big day. `key` prefixes everything saved in the browser, so it must differ
// from other planners' keys. `ovenDay` is the DAYS key the oven schedule runs on.
window.EVENT = { date: "2026-12-25", key: "xm26", ovenDay: "fri" };

// Tones: berry, pine, gold, plum, slate. Catered cooks: { name, catered: true }.
window.COOKS = {
  sundi:   { name: "Sundi",   tone: "berry" },
  mom:     { name: "Mom",     tone: "pine" },
  wynn:    { name: "Wynn",    tone: "gold" },
  pwapwa:  { name: "Pwa Pwa", tone: "plum" },
  michael: { name: "Michael", tone: "slate" },
};

window.DAYS = [
  { key: "mon", label: "Mon",       sub: "plan + shop", date: "2026-12-21" },
  { key: "tue", label: "Tues",      sub: "prep",        date: "2026-12-22" },
  { key: "wed", label: "Wed",       sub: "prep ahead",        date: "2026-12-23" },
  { key: "thu", label: "Xmas Eve",  sub: "make ahead",  date: "2026-12-24" },
  { key: "fri", label: "Xmas Day",  sub: "fire",        date: "2026-12-25" },
];

window.AISLES = [
  { key: "produce", label: "Produce" },
  { key: "meat",    label: "Meat" },
  { key: "dairy",   label: "Dairy + cheese" },
  { key: "bakery",  label: "Bakery" },
  { key: "pantry",  label: "Pantry" },
];

// Tickets that aren't tied to one dish.
window.EXTRA_TASKS = [
  { day: "mon", title: "Grocery run", text: "everything on the shopping list", who: null },
  { day: "thu", title: "Table", text: "set the table, find serving dishes + spoons", who: null },
  { day: "thu", title: "Oven check", text: "make sure the ham pan, two sheet pans + the 9×13 fit on two racks", who: "sundi" },
];

window.MENU = [
  { course: "To start", dishes: [
    { name: "Baked brie with cranberry", who: "sundi", maybe: true, note: "trying it out",
      meta: "Serves 6–8 as a nibble · small baking dish",
      tasks: [
        { day: "fri", text: "12:40: bake ~10 min at 400° after the veg come out" },
      ],
      ingredients: [
        { item: "Brie wheel",                amount: "8 oz",    aisle: "dairy" },
        { item: "Cranberry sauce",           amount: "⅓ cup",   aisle: "pantry" },
        { item: "Pecans",                    amount: "¼ cup",   aisle: "pantry" },
        { item: "Honey",                     amount: "1 tbsp",  aisle: "pantry" },
        { item: "Fresh rosemary",            amount: "1 sprig", aisle: "produce" },
        { item: "Crackers or sliced baguette",                  aisle: "bakery" },
      ],
      recipe: [
        "Oven to 400°. Set the brie in a small baking dish and score a shallow crosshatch on top.",
        "Spoon the cranberry sauce over, then scatter the pecans and a few rosemary needles.",
        "Bake 10–15 min, until the sides feel soft and the middle is just about to ooze.",
        "Drizzle with honey and serve right away with crackers or baguette.",
      ] },
  ]},
  { course: "Main", dishes: [
    { name: "Spiced holiday ham", who: "sundi", feature: true,
      note: "fennel, black pepper + chili crust",
      meta: "~9.5 lb bone-in half ham, fully cooked (Snake River Farms, in the freezer) · roasting pan · 325° to 140° inside, about 2–2½ hrs",
      source: { label: "Rub: Alison Roman — Holiday Ham with Many Mustards (ham only)", url: "https://www.alisoneroman.com/recipes/holiday-ham-with-many-mustards/" },
      tasks: [
        { day: "mon", text: "night: move ham from freezer to fridge, on a tray (Tues AM at the latest)" },
        { day: "thu", text: "grind the spice rub; jar it. Check the ham is fully thawed" },
        { day: "fri", text: "8:45 out of the fridge; score + rub. In at 9:30" },
        { day: "fri", text: "check temp from 11:00; out at 140° (~noon), tent + rest" },
        { day: "fri", text: "12:45 carve" },
      ],
      ingredients: [
        { item: "Bone-in half ham, fully cooked (already in the freezer)", amount: "~9.5 lb", aisle: "meat" },
        { item: "Whole fennel seeds",                 amount: "¼ cup",  aisle: "pantry" },
        { item: "Black peppercorns",                  amount: "2 tbsp", aisle: "pantry" },
        { item: "Red pepper flakes",                  amount: "2 tbsp", aisle: "pantry" },
        { item: "Kosher salt",                        amount: "2 tbsp", aisle: "pantry" },
        { item: "Light brown sugar",                  amount: "2 tbsp", aisle: "pantry" },
      ],
      recipe: [
        "Thaw: move the ham from the freezer to the fridge Monday night (Tuesday morning at the latest), on a tray. It takes 2–3 days. Backup: in its sealed packaging, submerged in cold water changed every 30 min, about 5 hours, then cook right away. Never on the counter or in warm water.",
        "Christmas Eve: coarsely grind the fennel seeds, peppercorns, and red pepper flakes (spice grinder, blender, or mortar and pestle) and mix in the salt and brown sugar. The rub is sized for a bigger ham, so you'll likely have extra; it keeps and is good on pork or chicken.",
        "8:45am: take the ham out of the fridge. Take off any plastic or netting. With a small sharp knife, score the outside all over, about ½ inch deep and ½ inch apart (crosshatched if you like).",
        "Rub the spice mix all over, pushing it into the cuts. Set the ham flat side down in a roasting pan and pour ½–1 cup water into the pan so the sugar doesn't burn and a sauce builds.",
        "9:15: preheat to 325°, low rack. 9:30: ham goes in, uncovered. Baste every 30–40 min with the pan juices.",
        "From 11:00, check the temperature in the thickest part (center of the meat, not touching bone). Tent loosely with foil if the outside is getting too dark. Running cold? Add time, don't raise the heat.",
        "At 140° (likely 11:15–12:15), take it out, tent loosely with foil, and rest at least 15–30 min. It stays hot under foil for 45 min or more, so finishing early is fine.",
        "12:45: save the pan juices for the gravy (see Ham gravy), then carve and serve."
      ] },
    { name: "Ham gravy", who: "sundi", addon: true, note: "herby pan sauce",
      meta: "Made from the ham's pan juices · no cooking, just stirring",
      source: { label: "Alison Roman — Holiday Ham with Many Mustards (pan sauce)", url: "https://www.alisoneroman.com/recipes/holiday-ham-with-many-mustards/" },
      tasks: [
        { day: "fri", text: "once the ham is in (~9:30): chop the cilantro or parsley" },
        { day: "fri", text: "12:45 pour off pan juices, stir in herbs" },
      ],
      ingredients: [
        { item: "Cilantro or parsley, tender leaves + stems", amount: "2 cups chopped", aisle: "produce" },
        { item: "Mustard or apple cider vinegar (optional)", amount: "a spoonful", aisle: "pantry" },
      ],
      recipe: [
        "Finely chop the cilantro or parsley, tender stems included. (Fine to do in the morning; keep it covered in the fridge.)",
        "The base is the water you poured into the ham's pan, which picks up the drippings and spices as the ham roasts and you baste.",
        "When the ham comes out, pour the pan juices into a medium bowl and stir in the herbs.",
        "Taste. For more bite, stir in a spoonful of mustard or a splash of apple cider vinegar (it's good without either).",
        "Serve alongside the sliced ham.",
      ] },
  ]},
  { course: "Sides", dishes: [
    { name: "Roasted red potatoes", who: "sundi",
      meta: "Sheet pan · 400° for 25–35 min",
      tasks: [
        { day: "fri", text: "once the ham is in (~9:30): halve potatoes, hold in cold water" },
        { day: "fri", text: "roast 12:10–12:40 at 400°" },
      ],
      ingredients: [
        { item: "Small red potatoes", amount: "3 lb",   aisle: "produce" },
        { item: "Olive oil",          amount: "3 tbsp", aisle: "pantry" },
        { item: "Kosher salt",                          aisle: "pantry" },
      ],
      recipe: [
        "Halve the potatoes. (Fine to do in the morning; keep them in a bowl of cold water, then dry well.)",
        "Toss with olive oil and salt and spread in a single layer on a sheet pan, cut side down for better browning. Don't crowd them or they steam.",
        "Roast at 400° for 25–35 min, until golden underneath and tender all the way through.",
      ] },
    { name: "Mac and cheese", who: "wynn",
      meta: "9×13 pan · assembled in the morning, baked from cold at 400° for 25–30 min",
      tasks: [
        { day: "fri", text: "once the ham is in (~9:30): assemble (unbaked), cover, fridge" },
        { day: "fri", text: "bake 12:10–12:40 at 400° until bubbly + browned" },
      ],
      recipe: [
        "Recipe incoming. Plan: assemble it unbaked in a 9×13 in the morning, cover, and refrigerate.",
        "Bake from cold at 400° for 25–30 min with the vegetables, until bubbly with a browned top.",
        "Gentler option: 325° for about 40 min, in around 11:20 alongside the ham (it'll sit longer before serving).",
      ] },
    { name: "Green beans almondine", who: "sundi",
      meta: "Serves 8 · stovetop, big skillet",
      tasks: [
        { day: "thu", text: "trim beans, slice shallot; bag and chill" },
        { day: "fri", text: "blanch, then toss with brown butter + almonds" },
      ],
      ingredients: [
        { item: "Green beans",     amount: "2 lb",     aisle: "produce" },
        { item: "Sliced almonds",  amount: "½ cup",    aisle: "pantry" },
        { item: "Butter",          amount: "3 tbsp",   aisle: "dairy" },
        { item: "Shallot",         amount: "1",        aisle: "produce" },
        { item: "Lemon",           amount: "1",        aisle: "produce" },
        { item: "Kosher salt",                         aisle: "pantry" },
      ],
      recipe: [
        "Boil the beans in well-salted water 3–4 min until bright and just tender. Drain and spread out to steam dry (or plunge in ice water if doing this early).",
        "In a big skillet, melt the butter over medium and cook the almonds, stirring, until they and the butter turn golden brown.",
        "Add the shallot for 1 min, then the beans; toss until hot.",
        "Squeeze over half the lemon, salt to taste, and serve.",
      ] },
    { name: "Roasted carrots", who: "sundi",
      meta: "Sheet pan · 400° for 25–35 min",
      tasks: [
        { day: "wed", text: "peel + cut to potato thickness; bag and chill" },
        { day: "fri", text: "roast 12:10–12:40 at 400°" },
      ],
      ingredients: [
        { item: "Carrots",       amount: "2 lb",    aisle: "produce" },
        { item: "Olive oil",     amount: "2 tbsp",  aisle: "pantry" },
        { item: "Kosher salt",                      aisle: "pantry" },
      ],
      recipe: [
        "Wednesday: peel the carrots and cut them to about the same thickness as the halved potatoes so they finish together. Store in a sealed bag or container in the fridge.",
        "Toss with olive oil and salt and spread out on a sheet pan (or share one big pan with the potatoes, as long as nothing's crowded).",
        "Roast at 400° for 25–35 min, depending on thickness, until browned at the edges and tender.",
      ] },
    { name: "Beets", who: "mom", note: "no oven needed" },
  ]},
  { course: "Dessert", dishes: [
    { name: "Sundi's Apple Pie", who: "sundi",
      meta: "Baked the day before, on Christmas Eve",
      tasks: [
        { day: "thu", text: "bake the pie; cool + cover" },
      ],
      ingredients: [
        { item: "Apples", aisle: "produce" },
      ] },
    { name: "Bûche de Noël", who: "wynn", bringing: true, shop: false },
  ]},
];

// Christmas Day oven schedule. Times are minutes before (-) or after (+) the meal, so changing
// the lunch time on the page shifts everything. Assumes one oven with two racks.
// Based on Sundi's oven notes for a ~9.5 lb fully cooked half ham, 1pm lunch.
//   at / until: start and end, in minutes from the meal (leave out `until` for a one-moment step).
//   temp:       set the oven to this — shown as a temperature change row.
//   dish:       name of a dish in MENU (pulls in who's making it + "maybe").
//   text:       what to do.  optional: true for nice-to-haves.  title: overrides the heading.
window.OVEN = {
  dinner: "13:00",
  steps: [
    { at: -255, title: "Ham prep", dish: "Spiced holiday ham", text: "Out of the fridge. Score it and rub on the spice mix." },
    { at: -225, temp: 325, text: "Preheat. Ham flat side down in the roasting pan, low rack." },
    { at: -210, until: -60, dish: "Spiced holiday ham", text: "In uncovered at 9:30, basting now and then. Start checking the temp at 11:00; tent with foil if it's getting dark. Out at 140° (~noon, could be 11:15–12:15), tent loosely, rest." },
    { at: -205, until: -165, title: "Prep while the ham roasts", text: "Halve the potatoes and hold them in cold water (carrots are already cut). Chop the herbs for the gravy. Assemble the mac and cheese (unbaked), cover, fridge." },
    { at: -100, until: -60, dish: "Mac and cheese", optional: true, text: "Gentler option instead of 12:10: bake at 325° alongside the ham, ~40 min. It sits longer before serving." },
    { at: -60, temp: 400, text: "Ham's out: raise the heat" },
    { at: -50, until: -20, dish: "Roasted red potatoes", text: "Sheet pan, single layer, cut side down." },
    { at: -50, until: -20, dish: "Roasted carrots", text: "With the potatoes (one big pan is fine if nothing's crowded)." },
    { at: -50, until: -20, dish: "Mac and cheese", text: "Other rack, straight from the fridge, until bubbly and browned." },
    { at: -35, until: -20, dish: "Green beans almondine", text: "Stovetop, while the veg roast: blanch, then brown butter + almonds." },
    { at: -20, temp: 0, text: "Oven off (or at 12:50 after the brie)" },
    { at: -20, until: -10, dish: "Baked brie with cranberry", optional: true, text: "If you're making it: veg and mac out, brie in for ~10 min." },
    { at: -15, title: "Gravy + carve", dish: "Ham gravy", text: "Pour off the pan juices, stir in the herbs. Then carve the ham." },
  ],
};
