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
  { day: "tue", title: "Ham size check", text: "will the carrots fit around the ham in the roasting pan? If yes, they roast together", who: "sundi" },
  { day: "thu", title: "Oven check", text: "make sure the ham pan, two sheet pans + the 9×13 fit on two racks", who: "sundi" },
];

window.MENU = [
  { course: "To start", dishes: [
    { name: "Baked brie with cranberry", who: "sundi", maybe: true, note: "trying it out",
      meta: "Serves 6–8 as a nibble · small baking dish · homemade cranberry sauce",
      tasks: [
        { day: "wed", text: "make the cranberry sauce; jar + chill" },
        { day: "fri", text: "11:40: bake ~20 min at 325° next to the ham; out at noon" },
      ],
      ingredients: [
        { item: "Brie wheel",                amount: "8 oz",    aisle: "dairy" },
        { item: "Fresh cranberries",         amount: "6 oz",    aisle: "produce" },
        { item: "Sugar",                     amount: "½ cup",   aisle: "pantry" },
        { item: "Orange (zest + juice)",     amount: "1",       aisle: "produce" },
        { item: "Pecans",                    amount: "¼ cup",   aisle: "pantry" },
        { item: "Honey",                     amount: "1 tbsp",  aisle: "pantry" },
        { item: "Fresh rosemary",            amount: "1 sprig", aisle: "produce" },
        { item: "Baguette",                  amount: "1",       aisle: "bakery" },
      ],
      recipe: [
        "Wednesday, cranberry sauce: simmer the cranberries, sugar, orange zest, and the orange's juice plus water to make ½ cup, stirring, until most berries burst and it thickens, about 10 min. It sets more as it cools. Jar and chill (keeps 1–2 weeks). You'll have extra.",
        "Christmas Day: set the brie in a small baking dish and score a shallow crosshatch on top. Spoon about ⅓ cup cranberry sauce over, then scatter the pecans and a few rosemary needles.",
        "Bake on the upper rack next to the ham at 325° for 15–20 min (11:40–noon), until the sides feel soft and the middle is just about to ooze.",
        "Drizzle with honey and put it out with sliced baguette for dipping while the ham rests and the sides roast.",
      ] },
  ]},
  { course: "Main", dishes: [
    { name: "Christmas ham", who: "sundi", feature: true,
      note: "fennel + black pepper crust",
      meta: "~9.5 lb bone-in half ham, fully cooked (Snake River Farms, in the freezer) · roasting pan · 325° to 140° inside, about 2–2½ hrs",
      source: { label: "Rub: Alison Roman — Holiday Ham with Many Mustards (ham only)", url: "https://www.alisoneroman.com/recipes/holiday-ham-with-many-mustards/" },
      tasks: [
        { day: "mon", text: "night: move ham from freezer to fridge, on a tray (Tues AM at the latest)" },
        { day: "wed", text: "grind the spice rub; jar it" },
        { day: "thu", text: "check the ham is fully thawed" },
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
        "Wednesday: coarsely grind the fennel seeds, peppercorns, and red pepper flakes (spice grinder, blender, or mortar and pestle) and mix in the salt and brown sugar. The rub is sized for a bigger ham, so you'll likely have extra; it keeps and is good on pork or chicken.",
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
    { name: "Rosemary roast potatoes", who: "sundi",
      meta: "Large sheet pan · 400° for 25–35 min, to match the oven schedule (the original is 375° for 30–45 min)",
      source: { label: "Cooking with Sundi — Rosemary Roast Potatoes", url: "https://cookingwithsundi.com/recipes/rosemary-roast-potatoes/" },
      tasks: [
        { day: "fri", text: "once the ham is in (~9:30): halve potatoes, hold in cold water; chop rosemary" },
        { day: "fri", text: "roast 12:10–12:40 at 400°" },
      ],
      ingredients: [
        { item: "Small red potatoes",  amount: "1.5 lb bag", aisle: "produce" },
        { item: "Olive oil",           amount: "¼–⅓ cup",   aisle: "pantry" },
        { item: "Fresh rosemary",      amount: "7–8 large sprigs", aisle: "produce" },
        { item: "Garlic powder",       amount: "~2 tbsp",   aisle: "pantry" },
        { item: "Kosher salt",                              aisle: "pantry" },
        { item: "Black pepper",                             aisle: "pantry" },
        { item: "Avocado oil or cooking spray (for the pan)", aisle: "pantry" },
      ],
      recipe: [
        "Halve the potatoes (quarter any big ones). Fine to do in the morning: keep them in cold water, then dry well.",
        "Strip the rosemary leaves and chop them finely.",
        "In a large bowl, mix the olive oil, rosemary, garlic powder, salt, and pepper. Add the potatoes and toss until coated.",
        "Oil or spray a large sheet pan and spread the potatoes out evenly, cut side down.",
        "Roast at 400° for 25–35 min (12:10–12:40), until golden and tender. Smaller pieces cook faster, so check at 25.",
        "Garnish the platter with a few extra rosemary sprigs if you have them.",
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
    { name: "Garlicky skillet green beans", who: "sundi",
      meta: "Blanched, then charred in a big skillet with garlic",
      tasks: [
        { day: "thu", text: "trim the beans; bag and chill" },
        { day: "fri", text: "~9:30 while the ham roasts: blanch, ice bath, dry, chill" },
        { day: "fri", text: "12:20: char in the skillet with garlic" },
      ],
      ingredients: [
        { item: "Green beans",   amount: "2 lb",     aisle: "produce" },
        { item: "Garlic",        amount: "6 cloves", aisle: "produce" },
        { item: "Olive oil",     amount: "3 tbsp",   aisle: "pantry" },
        { item: "Kosher salt",                       aisle: "pantry" },
        { item: "Black pepper",                      aisle: "pantry" },
      ],
      recipe: [
        "Blanch: boil the beans in well-salted water 2–3 min until bright green and just tender-crisp. Move to ice water, then drain and dry well (wet beans won't char). Fine to do in the morning and chill.",
        "Slice or smash the garlic.",
        "Heat the olive oil in a big skillet over medium-high until shimmering. Add the beans in a single layer (do two batches if they don't fit) and let them sit a few minutes to char before tossing.",
        "Add the garlic for the last 1–2 min so it turns golden without burning.",
        "Season with salt and plenty of pepper and serve.",
      ] },
    { name: "Roasted carrots", who: "sundi",
      meta: "Around the ham at 325° if they fit, or a sheet pan at 400°",
      tasks: [
        { day: "wed", text: "peel + cut to potato thickness; bag and chill" },
        { day: "fri", text: "roast with the ham 11:10–12:00 if they fit, otherwise 12:10–12:40 at 400°" },
      ],
      ingredients: [
        { item: "Carrots",       amount: "2 lb",    aisle: "produce" },
        { item: "Olive oil",     amount: "2 tbsp",  aisle: "pantry" },
        { item: "Kosher salt",                      aisle: "pantry" },
      ],
      recipe: [
        "Wednesday: peel the carrots and cut them to about the same thickness as the halved potatoes so they finish together. Store in a sealed bag or container in the fridge.",
        "Toss with olive oil and salt.",
        "If they fit around the ham: add them to the ham's roasting pan about 11:10 and roast at 325° for 40–50 min, until tender. They come out when the ham does.",
        "If not: spread on a sheet pan (or share one big pan with the potatoes, as long as nothing's crowded) and roast at 400° for 25–35 min, 12:10–12:40, until browned at the edges and tender.",
      ] },
    { name: "Beets", who: "mom", note: "no oven needed" },
    { name: "Shaved Brussels sprout salad", who: "sundi", maybe: true, note: "lemon, parmesan, cranberries",
      meta: "Serves 8 · no oven · dress up to an hour ahead",
      tasks: [
        { day: "thu", text: "shave the sprouts (bag with a paper towel); shake up the dressing; chill" },
        { day: "fri", text: "~12:00: dress the salad, top just before serving" },
      ],
      ingredients: [
        { item: "Brussels sprouts",          amount: "1½ lb",  aisle: "produce" },
        { item: "Lemon",                     amount: "2",      aisle: "produce" },
        { item: "Parmesan",                  amount: "2 oz",   aisle: "dairy" },
        { item: "Dried cranberries",         amount: "⅓ cup",  aisle: "pantry" },
        { item: "Olive oil",                 amount: "⅓ cup",  aisle: "pantry" },
        { item: "Dijon mustard",             amount: "1 tsp",  aisle: "pantry" },
        { item: "Honey",                     amount: "1 tsp",  aisle: "pantry" },
        { item: "Kosher salt",                                 aisle: "pantry" },
        { item: "Black pepper",                                aisle: "pantry" },
      ],
      recipe: [
        "Dressing: shake ¼ cup lemon juice (about 2 lemons), the olive oil, Dijon, honey, a big pinch of salt, and pepper in a jar.",
        "Christmas Eve: trim the sprouts and slice them as thin as you can with a knife or mandoline (or use a food processor's slicing blade). Toss to separate the leaves. Store undressed in a zip-top bag with a paper towel, air pressed out, in the fridge. A little browning at the cut edges is normal.",
        "Up to an hour before serving, toss the sprouts with most of the dressing and let them soften slightly.",
        "Right before serving, top with the dried cranberries and parmesan shaved with a vegetable peeler. Add the rest of the dressing if it needs it.",
      ] },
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
    { at: -255, title: "Ham prep", dish: "Christmas ham", text: "Out of the fridge. Score it and rub on the spice mix." },
    { at: -225, temp: 325, text: "Preheat. Ham flat side down in the roasting pan, low rack." },
    { at: -210, until: -60, dish: "Christmas ham", text: "In uncovered at 9:30, basting now and then. Start checking the temp at 11:00; tent with foil if it's getting dark. Out at 140° (~noon, could be 11:15–12:15), tent loosely, rest." },
    { at: -205, until: -165, title: "Prep while the ham roasts", text: "Halve the potatoes and hold them in cold water; chop the rosemary (carrots are already cut). Blanch the green beans, ice bath, dry, chill. Chop the herbs for the gravy. Assemble the mac and cheese (unbaked), cover, fridge." },
    { at: -110, until: -60, dish: "Roasted carrots", optional: true, text: "If they fit: into the ham's pan, around the ham, 40–50 min. Out with the ham." },
    { at: -100, until: -60, dish: "Mac and cheese", optional: true, text: "Gentler option instead of 12:10: bake at 325° alongside the ham, ~40 min. It sits longer before serving." },
    { at: -80, until: -60, dish: "Baked brie with cranberry", optional: true, text: "Upper rack next to the ham, 15–20 min. Out at noon to snack on while the sides roast." },
    { at: -60, temp: 400, text: "Ham's out: raise the heat" },
    { at: -50, until: -20, dish: "Rosemary roast potatoes", text: "Sheet pan, cut side down." },
    { at: -50, until: -20, dish: "Roasted carrots", text: "Only if they didn't go in with the ham. Share the pan with the potatoes if nothing's crowded." },
    { at: -50, until: -20, dish: "Mac and cheese", text: "Other rack, straight from the fridge, until bubbly and browned." },
    { at: -40, until: -20, dish: "Garlicky skillet green beans", text: "Stovetop: char the blanched beans in olive oil, garlic in at the end." },
    { at: -20, temp: 0, text: "Oven off" },
    { at: -15, title: "Gravy + carve", dish: "Ham gravy", text: "Pour off the pan juices, stir in the herbs. Then carve the ham." },
  ],
};
