// ================================================================
// DATA & STATE
// ================================================================
const PHASES =[
  {
    id:0, emoji:"⚠️", title:"Phase 0 — Safety & Pre-Demo Planning", color:"#EF4444",
    tasks:[
      {
        id:"t0_1", title:"Test for Lead Paint & Asbestos", est:45,
        badges:[{c:"b-red",t:"DO FIRST"},{c:"b-amber",t:"Health Risk"}],
        tools:["3M LeadCheck Swabs or Klean-Strip Lead Test Kit (~$10/3pk)","Asbestos mail-in test kit (PRO-LAB, ~$30 at Home Depot)","Nitrile gloves","Utility knife (asbestos sample)","N100 respirator"],
        steps:[
          "Purchase lead test swabs from Home Depot or Lowe's BEFORE touching anything. A 1901 building is virtually guaranteed to have lead paint.",
          "Rub the swab on painted surfaces: bathroom walls, kitchen walls, window trim, baseboards, and door frames. Pink/red reaction = lead present.",
          "If lead positive: use WET methods only when disturbing paint — dampen paint before scraping, NEVER dry sand, use a HEPA vacuum, wear N100 respirator and disposable Tyvek coveralls.",
          "For old linoleum (pre-1978): purchase an asbestos mail-in kit. Dampen the surface, cut a 1\"×1\" sample from a corner, seal in the bag, mail for testing.",
          "If asbestos is confirmed: DO NOT demo it yourself. Contact an EPA-certified abatement contractor. This will affect your budget — plan accordingly.",
          "Even if tests are negative: wear an N95 minimum during all demo. Seal off demo areas from the rest of your unit with 6-mil plastic sheeting and blue tape."
        ],
        note:"Kentucky requires EPA RRP lead-safe practices for pre-1978 renovation. Fines for non-compliance can exceed $37,500 per violation. This $45 test is the most important money you'll spend.",
        videos:[
          {l:"How to Test for Lead Paint (DIY)",u:"https://www.youtube.com/results?search_query=how+to+test+for+lead+paint+home+DIY"},
          {l:"Asbestos in Old Flooring — What To Do",u:"https://www.youtube.com/results?search_query=asbestos+old+linoleum+flooring+testing+removal+diy"}
        ]
      },
      {
        id:"t0_2", title:"Find & Safely Cap Active Uncovered Wall Sconce Breaker", est:15,
        badges:[{c:"b-red",t:"Electrical"},{c:"b-amber",t:"Fire Hazard if Ignored"}],
        tools:["Non-contact voltage tester (~$15–25, buy one — you'll use it constantly)","Flathead + Phillips screwdrivers","Wire nuts (assorted pack)","Electrical tape","Flush-mount metal junction box with blank cover plate (~$5 total)"],
        steps:[
          "Use your non-contact voltage tester on the exposed wires at the open sconce. If it beeps/lights = live. Do NOT touch bare wires.",
          "Go to your breaker panel. Flip breakers off one at a time, returning to test the sconce wires after each flip until the tester shows no voltage.",
          "Label that breaker clearly. BEFORE turning it off permanently, test every nearby outlet to see if any go dead — this tells you if the circuit is shared.",
          "If the breaker ONLY kills the sconce (no outlets affected): turn it off. Cap wires with wire nuts, wrap with electrical tape, install a flush-mount junction box over the opening with a blank cover. The box MUST be accessible — no drywalling over it.",
          "If the breaker also controls needed outlets: leave it ON. Cap and secure the wires inside a junction box as above (live wires in a properly covered junction box is code-legal). Schedule this conversation with your electrician when they come for the kitchen faux wall work (Phase 3) to save a service call fee.",
          "NEVER stuff uncapped wires into a wall without a junction box. This is a code violation and a fire hazard."
        ],
        note:"Combining this with the kitchen electrician visit in Phase 3 saves you $150–200 in service call fees. Mark it in your notes and address both at the same appointment.",
        videos:[
          {l:"Finding the Right Breaker for an Outlet or Fixture",u:"https://www.youtube.com/results?search_query=how+to+find+correct+breaker+for+outlet+fixture+diy"},
          {l:"How to Cap Wires Safely in a Junction Box",u:"https://www.youtube.com/results?search_query=how+to+cap+off+electrical+wires+junction+box+safely+DIY"}
        ]
      }
    ]
  },
  {
    id:1, emoji:"🔨", title:"Phase 1 — Bathroom Demo", color:"#F97316",
    tasks:[
      {
        id:"t1_1", title:"Safely Access Pipes Behind Tile Before Pulling Stuck Faucet Handles", est:0,
        badges:[{c:"b-amber",t:"Plumbing"},{c:"b-red",t:"Read Before Touching"}],
        tools:["Oscillating multi-tool (rent ~$40/day OR buy a budget Ryobi ~$60)","Cold chisel + 3lb hammer","Utility knife","Penetrating oil (PB Blaster, NOT WD-40)","Headlamp","Non-contact voltage tester","Grout saw or carbide grout blade for oscillating tool"],
        steps:[
          "DO NOT yank stuck handles. Corroded stems attached to old iron/brass valve bodies can snap the pipe inside the wall. This turns a $0 problem into a $500 emergency plumbing call.",
          "Instead: use your oscillating multi-tool with a grout blade to cut a 12\"×12\" access window in the tile centered on the faucet valves. This exposes the plumbing without any force on the fittings.",
          "Once visible — look for individual shutoff valves on the supply lines. If there are none (very common in old buildings), this is where you'll add SharkBite shutoffs AFTER the building water shutoff.",
          "For stuck handles: spray PB Blaster at the base of each handle, let soak 30 minutes. Use a rubber-coated handle puller tool ($8–15) to slowly work the handle free. Rock side-to-side gently.",
          "If the handle still won't budge — the cartridge is seized. Once water is off, use a cartridge puller tool to remove the cartridge. Trying to remove a seized cartridge with pliers will destroy the valve.",
          "Tile demo tip: score grout lines first with a utility knife, then use a chisel or oscillating tool to pop tiles. Work from the middle of a damaged area outward — never pry from an edge toward a tile you want to save."
        ],
        note:"Old homes frequently have galvanized steel pipes. These are brittle and can crack if torqued. Any unexpected cracking or hissing = stop and call a plumber immediately.",
        videos:[
          {l:"Removing Tile Around Plumbing Without Breaking Pipes",u:"https://www.youtube.com/results?search_query=how+to+remove+wall+tile+around+shower+faucet+plumbing+safely"},
          {l:"Removing Stuck Shower Faucet Handles",u:"https://www.youtube.com/results?search_query=how+to+remove+stuck+shower+faucet+handle+corroded+diy"}
        ]
      },
      {
        id:"t1_2", title:"Coordinate Building Water Shutoff & Install SharkBite Fittings on Shower/Sink Lines", est:80,
        badges:[{c:"b-blue",t:"Notify Tenants"},{c:"b-amber",t:"SharkBite"}],
        tools:["SharkBite push-to-connect caps and fittings (~$8–15 each at Home Depot)","SharkBite disconnect clip (~$3)","Pipe cutter or hacksaw","Emery cloth / deburring tool","Sharpie + tape measure","SharkBite pipe gauge/depth tool (often free with fittings)","Bucket + towels — lots of them","Calipers or pipe gauge to confirm 1/2\" vs 3/4\""],
        steps:[
          "Notify ALL tenants AND building management at least 24 hours in advance. Early weekend morning is the most considerate time. Plan for a 2–3 hour window.",
          "Stage everything BEFORE shutoff: all fittings opened, tools laid out, bucket in place. Practice inserting a SharkBite fitting on a scrap pipe piece beforehand so you're not learning under pressure.",
          "At shutoff: have your contact flip the building main. Open your faucet immediately to drain pressure. Work fast but deliberately.",
          "Cut supply lines with a pipe cutter (cleaner cut, less vibration than a hacksaw — better for old pipes). Leave at least 1\" of straight pipe past any elbow or fitting.",
          "Deburr and clean the cut ends with emery cloth — a 1\" section cleaned past the cut. SharkBite WILL drip-leak if there are burrs, paint, or scale on the pipe. This is the #1 beginner mistake.",
          "Confirm your pipe size (usually 1/2\" for supply branches). Push SharkBite fitting straight onto pipe until you feel and hear it click. Pull test — it should not budge. Cap any lines not being immediately replumbed.",
          "Signal to turn water on. Watch each fitting for 2–3 minutes. If a fitting drips: use the disconnect clip to push back and pull off — clean and reinstall. Don't tighten — SharkBites don't tighten, they re-seat.",
          "Total water-off time goal: under 30 minutes if you are prepared."
        ],
        note:"SharkBite fittings are fully code-legal in Kentucky for supply lines and pass inspection. They must remain accessible — do not bury behind drywall without an access panel.",
        videos:[
          {l:"SharkBite Fittings — Complete Beginners Guide",u:"https://www.youtube.com/results?search_query=sharkbite+fittings+how+to+use+plumbing+beginners+complete+guide"},
          {l:"How to Cut Copper & Galvanized Pipe",u:"https://www.youtube.com/results?search_query=how+to+cut+copper+galvanized+pipe+diy+pipe+cutter"}
        ]
      },
      {
        id:"t1_3", title:"Full Bathroom Demo — Linoleum, Wall Tile, Tub, Faucets, Toilet", est:30,
        badges:[{c:"b-amber",t:"Demo"},{c:"b-red",t:"Lead Protocol"}],
        tools:["Oscillating multi-tool + scraper blade","Floor scraper (long handle, stand-up model — save your back)","Reciprocating saw","Cold chisel + 3lb demo hammer","Pry bar (12\" + 24\")","Heavy-duty contractor bags (3-mil)","N100 respirator + safety glasses + work gloves + Tyvek coveralls if lead positive","Drain wrench or needle-nose pliers"],
        steps:[
          "LINOLEUM: Score into 6\"×6\" sections with a utility knife. Heat with a heat gun to soften adhesive, then pry up with floor scraper. If lead-tested positive: wet the linoleum first, use wet methods throughout, HEPA vacuum all debris.",
          "WALL TILE: Score grout lines with utility knife or oscillating grout blade first. Chisel from grout joints to pop tiles off. Expect plaster damage behind — that's fine, you're replacing the shower surround with cement board.",
          "TUB (cast iron): Unscrew the drain stopper, then use a drain wrench to remove the drain flange. Cut the overflow pipe caulk. CAST IRON TUBS weigh 300–500 lbs — do NOT try to move it whole. Score caulk around perimeter, then use a reciprocating saw to cut it into 4–5 sections for removal. Steel tubs can often go whole.",
          "TOILET: Flush to empty tank. Shut supply valve. Sponge out remaining water. Disconnect supply line. Unscrew the two base bolts (cut with hacksaw if corroded). Rock toilet gently to break wax seal. Lift straight up. Cap the flange hole with a rag or flange cap to block sewer gas.",
          "FAUCETS: With water off, remove handles (may need handle puller tool). Use basin wrench or adjustable wrench for faucet bodies. Showerhead: use a strap wrench counterclockwise — never bare pliers on chrome threads.",
          "Dispose: Cast iron goes to a scrap metal yard (often they pay you). Rent a mini dumpster for $150–200 or use city bulk pickup."
        ],
        note:"Rent a demo dumpster OR coordinate a city bulk pickup before you start. Old buildings produce a LOT of debris. Don't get caught with it piled in the unit.",
        videos:[
          {l:"Full Bathroom Demo for Beginners",u:"https://www.youtube.com/results?search_query=full+bathroom+demolition+diy+beginners+complete"},
          {l:"How to Remove a Cast Iron Bathtub (Cut Apart)",u:"https://www.youtube.com/results?search_query=how+to+remove+cast+iron+bathtub+cut+apart+diy"},
          {l:"How to Remove a Toilet — Step by Step",u:"https://www.youtube.com/results?search_query=how+to+remove+toilet+diy+beginners+step+by+step"}
        ]
      },
      {
        id:"t1_4", title:"Remove Mid-Wall Bathroom Skirting from Plaster Walls (Save Vanity)", est:0,
        badges:[{c:"b-green",t:"No Cost"}],
        tools:["Oscillating multi-tool with wood blade","Pry bar (12\")","Utility knife","Wide putty knife","Moving blankets + zip ties (for vanity protection)"],
        steps:[
          "Score ALL paint and caulk lines where skirting meets plaster with a utility knife before touching the pry bar. Skipping this tears chunks of plaster off the wall.",
          "Insert putty knife into the scored joint first, then work up to the pry bar. Work in 4\"–6\" increments along the skirting — never lever a long section at once.",
          "Use the oscillating tool to cut any nails or screws from the face if they're accessible rather than prying against them.",
          "VANITY REMOVAL: Photograph the plumbing connections from multiple angles before disconnecting anything. Shut off supply valves under the sink. Disconnect P-trap drain (bucket ready) and both supply lines. Label all pipes with tape. Two people to move — vanities are heavier than they look. Protect with moving blankets in another room.",
          "After skirting removal: old adhesive residue on plaster is normal. Scrape with a stiff putty knife. Fill any plaster damage with Durabond 90 (first coat — dries hard) topped with Plus 3 joint compound for final finish."
        ],
        videos:[
          {l:"Removing Trim from Plaster Walls Without Damage",u:"https://www.youtube.com/results?search_query=removing+baseboard+trim+from+plaster+walls+without+damage+diy"}
        ]
      }
    ]
  },
  {
    id:2, emoji:"🍽️", title:"Phase 2 — Kitchen Demo", color:"#F97316",
    tasks:[
      {
        id:"t2_1", title:"Remove Kitchen Linoleum, Counters & Cabinets", est:20,
        badges:[{c:"b-amber",t:"Demo"}],
        tools:["Impact driver + drill","Reciprocating saw","Oscillating multi-tool","Pry bar + wrecking bar","Stand-up long-handled floor scraper","Adjustable wrench + basin wrench","3-mil contractor bags"],
        steps:[
          "COUNTERS FIRST: Disconnect sink supply lines and P-trap drain (bucket ready). Counters are usually held by caulk and a few screws from inside the cabinet. Cut the caulk bead with utility knife, remove screws, lift off.",
          "UPPER CABINETS: These are screwed through their back into the wall. Have a helper hold each cabinet while you remove screws. For giant through-bolts: attempt to back them out with an impact driver. If stripped, use a reciprocating saw to cut the bolt shank flush with the cabinet back, then pry the cabinet off.",
          "BASE CABINETS: Remove the toe kick first (usually stapled or nailed). Remove screws connecting cabinets to each other before the wall screws — they often form one interconnected unit.",
          "LINOLEUM: Score, heat with heat gun, scrape. Kitchen adhesive is often thick from age — a stand-up floor scraper saves significant back strain. Wet method if lead/asbestos positive.",
          "GAS STOVE: Do NOT disconnect the gas yourself. Pull the range forward slightly from the wall to work around it. A licensed plumber or gas company handles gas line capping.",
          "DONATION TIP: Habitat for Humanity ReStore offers free pickup of usable cabinets in many KY cities — worth a call before hauling."
        ],
        videos:[
          {l:"Removing Kitchen Cabinets from Plaster Walls",u:"https://www.youtube.com/results?search_query=how+to+remove+old+kitchen+cabinets+plaster+walls+diy"},
          {l:"Removing Old Kitchen Countertops",u:"https://www.youtube.com/results?search_query=how+to+remove+kitchen+countertops+diy+beginners"}
        ]
      },
      {
        id:"t2_2", title:"Remove Kitchen Mid-Wall Skirting, Odd Spacers & Counter Extensions", est:0,
        badges:[{c:"b-green",t:"No Cost"}],
        tools:["Oscillating multi-tool","Pry bar (12\" + 24\")","Utility knife","Putty knife","Shop vac"],
        steps:[
          "Photograph EVERYTHING — especially the electrical conduit routing — before removing anything. You will need these photos when planning the faux wall.",
          "Score all paint/caulk lines before prying. Same technique as bathroom skirting removal.",
          "The odd cabinet spacers and counter extensions: once cabinets are removed, these become visible as shimmed wood blocks or thin plywood strips. They should be removable by hand or small pry bar.",
          "The raised middle floor section: after spacers are removed, check whether the floor itself is raised (subfloor issue) or if it was just the spacers. This determines whether you need SLU in this area.",
          "Note conduit heights, outlet positions, and which direction the conduit runs — the electrician will need this info when you discuss the faux wall re-route.",
          "Clean everything to bare plaster and subfloor before Phase 3 framing begins."
        ],
        videos:[
          {l:"Removing Old Wood Trim & Skirting from Plaster",u:"https://www.youtube.com/results?search_query=removing+wood+trim+skirting+plaster+walls+old+house+diy"}
        ]
      }
    ]
  },
  {
    id:3, emoji:"🏗️", title:"Phase 3 — Rough Work: Framing, Electrical & Exhaust", color:"#EAB308",
    tasks:[
      {
        id:"t3_1", title:"Replace Non-Working Bathroom Exhaust Fan", est:75,
        badges:[{c:"b-amber",t:"Electrical"}],
        tools:["Non-contact voltage tester — mandatory","Screwdrivers","Drill + bits","Jigsaw (if enlarging ceiling hole)","Wire nuts + electrical tape","New exhaust fan: Panasonic WhisperFit FV-0511VF1 (~$60) or Broan 688 (~$40)"],
        steps:[
          "Turn off the bathroom breaker. Confirm dead with your voltage tester before touching any wires.",
          "Remove old fan grille (usually snaps off). Unplug the motor unit from its receptacle inside the housing. Unscrew the housing from the ceiling joist.",
          "Take a photo of the wire connections before disconnecting. Disconnect the wires.",
          "If upgrading to a different size: use a jigsaw to adjust the ceiling opening as needed. Check existing duct diameter (usually 3\"–6\" round).",
          "Mount the new housing to the joist using the included brackets. Connect wires: black-to-black, white-to-white, bare copper/green to ground.",
          "Route duct to the existing exterior vent OR up through the attic to an exterior cap. CRITICAL: the duct MUST exit the building — not into the attic. Attic venting causes mold.",
          "Install grille, restore breaker, test. A good fan should clear mirror-fogging steam in 5–7 minutes."
        ],
        note:"The Panasonic WhisperFit is nearly silent and moves far more air than cheap builder fans for only $20 more. In a small bathroom, a good fan prevents mold for years. Worth the upgrade.",
        videos:[
          {l:"Replace Bathroom Exhaust Fan — Complete DIY Guide",u:"https://www.youtube.com/results?search_query=how+to+replace+bathroom+exhaust+fan+diy+beginners+complete"}
        ]
      },
      {
        id:"t3_2", title:"Replace 6'×6' Section of Drywall in Bathroom (Beside Toilet)", est:45,
        badges:[{c:"b-amber",t:"Drywall"}],
        tools:["Stud finder (magnetic or electronic)","Drywall/jab saw","T-square or long straightedge","Drill + 1-5/8\" drywall screws","1/2\" moisture-resistant drywall (green board) or cement board","Pre-mixed Plus 3 joint compound","Mesh drywall tape","150-grit sanding sponge + pole sander"],
        steps:[
          "Find studs with a stud finder. Mark lightly with pencil. Standard spacing is 16\" on center.",
          "Cut your patch to land exactly on studs on both sides — patches floating in the air (not on a stud) will crack at the joint. Cut to the nearest stud past the damaged area.",
          "Cut carefully — there is likely wiring in this wall. Score with utility knife, then use a jab saw. Don't thrust the saw deep on first passes.",
          "In a bathroom: use moisture-resistant greenboard (~$14/sheet at Home Depot) minimum. Within 2\" of the toilet or any water source, use cement board instead.",
          "Screw new panel to studs every 8\" along edges, 12\" in the field. Countersink screw heads slightly.",
          "Tape all joints with mesh tape. Apply coat of Plus 3 with a 6\" knife. Let dry 24 hrs. Sand. Second coat with 10\" knife feathered 4–6\" beyond first. Repeat until invisible. Prime before painting."
        ],
        videos:[
          {l:"How to Patch a Large Drywall Section — Full Guide",u:"https://www.youtube.com/results?search_query=how+to+patch+large+section+drywall+beginners+diy"}
        ]
      },
      {
        id:"t3_3", title:"Build 3.5'×3' Bathroom Partition Wall Addition (Floor to Ceiling)", est:120,
        badges:[{c:"b-amber",t:"Framing"}],
        tools:["Measuring tape + speed square","Chalk line + plumb bob","Circular saw or miter saw","Drill/impact driver + 3\" screws","Tapcon masonry screws (if bottom plate on concrete)","4' level — critical","2×4 lumber (pressure-treated for bottom plate if over concrete)","1/2\" moisture-resistant drywall"],
        steps:[
          "Measure and mark the exact wall footprint on the floor with chalk line. Transfer the line to the ceiling with a plumb bob or laser level.",
          "Cut bottom plate (2×4, PT if floor is concrete) and top plate to 3.5'. Lay both together flat and mark stud locations at 16\" OC with an X on the stud side.",
          "Cut studs to: ceiling height MINUS 3\" (for top and bottom plate thickness). They must be snug.",
          "Assemble the wall flat on the floor: drive screws through plates into stud ends. Tilt up into position.",
          "Check both faces with your 4' level. Shim the bottom as needed. Anchor bottom plate to floor (Tapcon into concrete, or 3\" screws into subfloor/joists for wood). Anchor top plate to ceiling joist (use stud finder to locate it).",
          "Anchor the side stud to the existing adjacent wall with 3\" screws through the end stud.",
          "Install drywall (moisture-resistant in bathroom), tape, mud, sand. If any plumbing or electrical must run through this wall, rough that in BEFORE drywalling."
        ],
        note:"This wall sits atop an existing partition — make sure the framing is plumb and the new wall aligns perfectly with the wall below it. A laser level makes this much easier than a plumb bob.",
        videos:[
          {l:"How to Build a Non-Load-Bearing Partition Wall",u:"https://www.youtube.com/results?search_query=how+to+build+partition+wall+non+load+bearing+beginners+diy"}
        ]
      },
      {
        id:"t3_4", title:"Kitchen Faux Wall: Frame, Block for Cabinets + Hire Electrician for Conduit Re-Route", est:500,
        badges:[{c:"b-blue",t:"Electrician Required"},{c:"b-green",t:"Code Approved"}],
        tools:["2×4 lumber (furring strips or full stud wall frame)","3\" construction screws + pocket screws","Drill/impact driver + bit set","4' level","Stud finder","Circular saw","1/2\" drywall + screws","Tape measure + chalk line"],
        steps:[
          "YES — a faux/pony wall over existing plaster for cabinet mounting is completely legal and standard practice for old houses. It is non-structural cosmetic framing.",
          "FRAME PLAN: Install 2×4 framing directly against the existing plaster. The new wall face will be one stud-width (3.5\") out from the existing plaster. This creates a uniform flat surface.",
          "BLOCKING: While framing, add extra 2×6 or doubled 2×4 horizontal blocking at cabinet-hanging heights — typically 54\" for upper cabinet bottoms and 84\" for upper cabinet tops. This gives you solid anchor points anywhere along the wall without hunting for studs.",
          "GAS LINE: Do NOT frame over the gas stove supply line. Build a framed opening with a minimum 12\" clearance around the gas valve and pipe. Add a small removable access panel here.",
          "ELECTRICIAN SCOPE (combine this visit with Phase 0 wall sconce task to save $150+ service fee): Have the electrician pull the exposed conduit runs INSIDE the new faux wall cavity, install proper junction boxes at all splice points, and mount new flush-mount outlet boxes at the correct height for your counter (18\" above counter surface is standard).",
          "Once electrician work is complete and permitted, hang 1/2\" drywall over the frame, tape, mud, sand, and prime.",
          "COST BREAKDOWN: ~$300–400 electrician labor + permit + ~$100 lumber and drywall = ~$500 total."
        ],
        note:"Always ask the electrician to pull the electrical permit themselves — it's included in their license and the HOA won't notice. A permitted job protects you if you ever sell.",
        videos:[
          {l:"Building a Faux Furring Wall Over Plaster",u:"https://www.youtube.com/results?search_query=building+faux+furring+wall+over+plaster+uneven+walls+diy"},
          {l:"Adding Blocking for Cabinet Installation",u:"https://www.youtube.com/results?search_query=adding+blocking+between+studs+kitchen+cabinet+installation+diy"}
        ]
      }
    ]
  },
  {
    id:4, emoji:"💧", title:"Phase 4 — Bathroom Subfloor, Waterproofing & Shower Build", color:"#3B82F6",
    tasks:[
      {
        id:"t4_1", title:"Replace Bathroom Subfloor (AdvanTech, Liquid Nail, 2.5\" Screws)", est:120,
        badges:[{c:"b-blue",t:"Structural"}],
        tools:["3/4\" AdvanTech T&G subfloor panels (or 5/8\" standard T&G plywood — AdvanTech is worth the extra $10/sheet)","Circular saw set to subfloor thickness ONLY","Drill/impact driver","2.5\" subfloor screws (coarse thread — NOT drywall screws)","Liquid Nails Heavy Duty construction adhesive","Caulk gun","Pry bar","Probe screwdriver (for testing rot)"],
        steps:[
          "After demo, probe the entire existing subfloor with a screwdriver. Soft, spongy wood = rot. Cut out all rot to the nearest joist. Also check for mold — treat any mold with Zinsser Mold Killing Primer before installing new material.",
          "Cut replacement sections so the edges always land on a joist — never in mid-air. Mark your joists on the wall before cutting.",
          "Apply a generous bead of Liquid Nails subfloor adhesive to every joist the new panel will sit on. This eliminates squeaks.",
          "Drop new panel in place. Drive 2.5\" subfloor screws every 6\" along edges (on joists) and every 8\" in the field (into joists). Countersink heads slightly — never proud.",
          "Transition between old and new subfloor sections: fill height differences with floor leveling compound (Henry FloorPatch) or sand down high edges. The goal is a smooth, flat surface with no lips.",
          "Press everywhere — any remaining soft spots need additional screws driven into the joists from above, or construction adhesive injected from below through a drilled hole."
        ],
        note:"AdvanTech vs standard OSB: AdvanTech costs ~$5–10 more per sheet but resists moisture dramatically better. In a bathroom subfloor, this matters. It's the right choice.",
        videos:[
          {l:"How to Replace a Bathroom Subfloor — Full Guide",u:"https://www.youtube.com/results?search_query=how+to+replace+bathroom+subfloor+diy+beginners+full+guide"}
        ]
      },
      {
        id:"t4_2", title:"SLU vs Leveler Decision for Bathroom Floor", est:60,
        badges:[{c:"b-blue",t:"Floor Prep"}],
        tools:["Floor leveling primer (manufacturer-specific — DO NOT skip)","Self-leveling compound: Henry 555 or Mapei Ultraplan (large areas) OR Mapei Planipatch (spot fill)","1/2\" drill + paddle mixer","Gauge rake","Flat trowel","Mixing bucket (5-gal)","Knee pads"],
        steps:[
          "DECISION: Check your floor with a 10' straightedge. If the floor is within 3/16\" of level over 10 feet after new subfloor is installed — SKIP SLU and go straight to Ditra. If it's worse than that, you need leveler.",
          "SPOT FILL (small dips/humps only): Mapei Planipatch mixed with Planicrete or Henry 565 FloorPatch. Apply with a trowel, let set, sand. Fast and cheap.",
          "FULL SLU (floor slopes > 1/4\" per foot or large areas): Henry 555 or Mapei Ultraplan. Both are pourable and self-level.",
          "PRIMER IS MANDATORY: Apply manufacturer's primer to the entire subfloor and let dry 30–60 minutes. SLU on unprimed wood is absorbed instantly and won't level — you will waste the entire bag.",
          "Mix SLU exactly to package instructions (ratio is critical — do not eyeball it). Pour from the lowest point, spreading with a gauge rake. Let the compound find its own level. You have 10–15 minutes before it sets.",
          "Cure time: minimum 24 hours before Ditra or tile installation."
        ],
        note:"For the shower pan area specifically, SLU is less critical — the pan itself establishes the slope. Focus leveling work on the bathroom floor outside the shower footprint.",
        videos:[
          {l:"Self Leveling Compound — Beginners Complete Guide",u:"https://www.youtube.com/results?search_query=self+leveling+compound+floor+beginners+how+to+diy+complete"}
        ]
      },
      {
        id:"t4_3", title:"Install Cement Backer Board in Shower + Fill Joints with Thinset & Schluter Kerdi-Band Tape", est:90,
        badges:[{c:"b-blue",t:"Waterproofing"},{c:"b-red",t:"Unmodified Thinset Only"}],
        tools:["1/2\" Durock, HardieBacker, or USG cement board","1-5/8\" cement board screws (specifically rated — not drywall screws)","Carbide scoring knife (for cutting cement board)","Schluter Kerdi-Band (2\"–4\" tape for joints and corners)","UNMODIFIED thinset: Versabond Flex or Mapei Kerabond (white bags)","6\" taping knife","Drill/impact driver","Tape measure + pencil"],
        steps:[
          "SYSTEM NOTE: If using a Schluter Kerdi shower pan (foam tray), you should also use Kerdi membrane on the walls for a fully-waterproof system. If using an acrylic pan, standard cement board + Kerdi-Band at seams is sufficient.",
          "Cut cement board: score repeatedly with a carbide knife and snap. Use circular saw with fiber cement blade for complex cuts (do this OUTSIDE — the dust is severe).",
          "Leave 1/8\" gap at all panel joints and corners — do not butt tight. Leave 1/4\" gap at the floor. These gaps prevent cracking from movement.",
          "Screw to studs every 8\" using cement board screws. DO NOT use drywall screws — they corrode. DO NOT use standard joint compound on cement board — it won't stick.",
          "KERDI-BAND TAPING: Mix unmodified thinset to peanut butter consistency. Apply a skim coat over each joint. Embed Kerdi-Band into wet thinset, pressing firmly with a wide taping knife. Apply a thin covering coat of thinset over the tape. Repeat for every joint and corner.",
          "CRITICAL — floor-to-wall corner joint: This is the most common shower leak point. Kerdi-Band here is NOT optional. Use a pre-folded corner piece or fold the band yourself into the corner.",
          "Let cure 24 hours before tiling."
        ],
        note:"UNMODIFIED thinset (Versabond, Kerabond, Mapei Kerabond+) is required for Schluter products. Modified thinset (with polymer additives) prevents Kerdi from waterproofing properly. Check the bag — it must say 'unmodified.'",
        videos:[
          {l:"Installing Cement Board in a Shower — Full Guide",u:"https://www.youtube.com/results?search_query=how+to+install+cement+board+shower+walls+beginners+diy"},
          {l:"Schluter Kerdi-Band Waterproofing Step by Step",u:"https://www.youtube.com/results?search_query=schluter+kerdi+band+shower+waterproofing+step+by+step+diy"}
        ]
      },
      {
        id:"t4_4", title:"Install Acrylic or Schluter Kerdi Left-Drain Shower Pan + Kentucky Drain Sizing", est:220,
        badges:[{c:"b-blue",t:"Plumbing"},{c:"b-red",t:"Level Critical"},{c:"b-amber",t:"KY Code: 2\" Drain Required"}],
        tools:["Acrylic shower base left drain: MAAX or American Standard (~$150–250) OR Schluter Kerdi shower tray (~$200–350)","Unmodified thinset (1–2 bags for mortar bed)","1/4\" notched trowel","4' level","Rubber mallet","Pencil + tape measure","Caulk gun + 100% silicone (color-matched to tile/grout)","Sioux Chief adjustable drain extension (if drain height needs adjusting)"],
        steps:[
          "DRAIN SIZE — KENTUCKY CODE: The Kentucky Plumbing Code follows the International Plumbing Code. Shower drain minimum = 2\" diameter. Your old tub drain is likely 1.5\" (older) or 2\". MEASURE IT or have a plumber check. If it is 1.5\", you MUST upgrade to 2\" for a new shower installation — this is required, not optional.",
          "CHEAPEST DRAIN REUSE: If your drain is already 2\", a Sioux Chief adjustable shower drain extension ($15–25) threads into the existing drain body and allows you to adjust for the new floor height. This is the cheapest and easiest path.",
          "PAN CHOICE — Acrylic vs Kerdi: Acrylic pans install in 30 min, come pre-sloped, are durable and waterproof. Kerdi foam trays are set in mortar and tiled to match your walls (premium look). For a first-time installer on a strict budget, a quality acrylic pan is the practical choice.",
          "ACRYLIC PAN INSTALL: Dry-fit first to check drain alignment. Apply full mortar bed to subfloor per manufacturer (this supports the pan and prevents flex cracking). Set pan in position. Check for level on all 4 sides — a rocking pan will crack. Let mortar cure 24 hours.",
          "Connect drain body per instructions. Most acrylic pans use a compression-fit drain — the drain body presses into the pan hole from above.",
          "Caulk the joint between pan and cement board walls with 100% silicone — NOT grout. This joint must flex and silicone is the correct material."
        ],
        note:"Rain showerhead note: adding a rain head requires a second supply rough-in (a drop-ell run to the ceiling). If your plumber is already there for the drain upgrade, have them rough in the rain head supply at the same time for minimal extra cost.",
        videos:[
          {l:"Installing an Acrylic Shower Base/Pan — DIY",u:"https://www.youtube.com/results?search_query=how+to+install+acrylic+shower+base+pan+mortar+bed+diy"},
          {l:"Schluter Kerdi Shower Tray Installation",u:"https://www.youtube.com/results?search_query=schluter+kerdi+shower+tray+foam+base+installation+diy"}
        ]
      },
      {
        id:"t4_5", title:"Shower Faucet Decision: Reuse 2-Handle Setup vs Upgrade to Single-Handle Pressure-Balancing Valve", est:180,
        badges:[{c:"b-amber",t:"Plumbing Decision"},{c:"b-red",t:"KY Code: Pressure Balance Required for New Install"}],
        tools:["Adjustable wrench / channel-lock pliers","Teflon tape","New shower trim kit (if reusing existing valve body)","OR Delta Monitor 1300 or Moen Posi-Temp valve ($80–150) + plumber labor (~$100–150 for 45 min)"],
        steps:[
          "KENTUCKY CODE: For a NEW shower installation (which this is — you're converting a tub to shower-only), Kentucky IPC requires a pressure-balancing or thermostatic valve. A standard two-handle setup without pressure-balancing does NOT meet this requirement. Scalding hazard when toilets flush.",
          "RECOMMENDATION: Budget for a plumber to install a Delta Monitor 1400 or Moen M-PACT single-handle pressure-balancing valve when they come for the drain work. This is 30–45 min of extra labor ($100–150) on an existing plumber visit.",
          "DELTA/MOEN ADVANTAGE: Universal valve systems let you swap the trim (handles, plates, showerhead arm) to match your aesthetic at any time without touching the valve — ever again. This is future-proof.",
          "RAIN HEAD: Adding a rain head at rough-in = the plumber runs a 1/2\" branch to the ceiling (20 min of work). Do this now or it means opening the wall again later.",
          "BUDGET OPTION if truly stretched: Replace the 2-handle trim kit with a matching set that fits the existing valve body, noting this for future upgrade. Costs ~$40 in trim vs $250+ for full replumb. Not code-compliant for a new installation, but functional.",
          "WHEN PLUMBER IS THERE: Get quotes for drain upgrade (if needed), new valve rough-in, and rain head rough-in all at once. Bundled, this should be $250–400 in labor."
        ],
        note:"A pressure-balancing valve is required by code and is a genuine safety feature. A single-handle Delta or Moen valve is also drastically easier for guests to use than a 2-handle setup.",
        videos:[
          {l:"Pressure Balancing Valve — Why It Matters",u:"https://www.youtube.com/results?search_query=pressure+balancing+shower+valve+why+important+code+requirement"},
          {l:"How to Install a Delta Shower Valve (Rough-In)",u:"https://www.youtube.com/results?search_query=how+to+install+delta+monitor+shower+valve+rough+in+diy"}
        ]
      }
    ]
  },
  {
    id:5, emoji:"🪟", title:"Phase 5 — Bathroom Tiling", color:"#14B8A6",
    tasks:[
      {
        id:"t5_1", title:"Install Schluter Ditra Uncoupling Membrane on Bathroom Floor (Movement Protection)", est:110,
        badges:[{c:"b-teal",t:"Crack Prevention"},{c:"b-red",t:"V-Notch Trowel Required"}],
        tools:["Schluter Ditra (standard) or Ditra-XL (extra deflection)","UNMODIFIED thinset: Versabond or Mapei Kerabond (MUST be unmodified for Ditra)","1/4\"×3/16\" V-notched trowel (Schluter-specific — NOT a standard square notch)","Grout float or roller to embed Ditra","Utility knife (to cut Ditra)","4' level or straightedge"],
        steps:[
          "WHY DITRA: Old houses have joists that flex slightly. Normal cement board + tile will crack over time as the substrate and tile move independently. Ditra uncouples them — each layer can move without transferring stress to the tile.",
          "Sweep and vacuum the subfloor spotlessly. Any debris under Ditra = a hollow spot = a future cracked tile.",
          "Apply unmodified thinset to the subfloor with the SPECIFIC V-notch trowel (1/4\"×3/16\" — Schluter requires this exact size for Ditra). Work in manageable 3'×3' sections.",
          "Unroll Ditra fleece-side DOWN into the wet thinset. Press firmly with your hands first, then use a grout float to firmly embed it — EVERY waffle cup in the Ditra must be filled with thinset. Run the float in two perpendicular directions.",
          "Overlap Ditra pieces by exactly one row of cups (~1/4\"). No tape needed at joints.",
          "Cut Ditra with a utility knife and straightedge. Score once and snap, or just cut directly.",
          "Cure 24 hours. Tile goes directly ON Ditra using unmodified thinset. Do not install cement board over Ditra."
        ],
        videos:[
          {l:"Schluter Ditra Installation — Complete Tutorial",u:"https://www.youtube.com/results?search_query=schluter+ditra+installation+complete+tutorial+diy+floors"}
        ]
      },
      {
        id:"t5_2", title:"Thinset & Install Shower Wall Tile (Walls Always Before Floors)", est:280,
        badges:[{c:"b-teal",t:"Tile Work"},{c:"b-amber",t:"Walls First — Always"}],
        tools:["Porcelain tile (12\"×24\" from Floor & Decor or Lowe's — budget ~$1–2/sqft)","Modified thinset for walls: Versabond or Mapei Porcelain Plus (gray or white)","1/4\"×3/8\" square-notch trowel (for tiles 12\"+ wide)","Tile spacers (1/16\" or 1/8\")","4' level + 2' level","Tile wet saw (rent ~$35/day from Home Depot — worth it for clean cuts)","Grout float + grout + mixing bucket","5-gal bucket + grout sponge + clean water","Schluter Jolly or Schiene trim for all exposed tile edges"],
        steps:[
          "WALLS BEFORE FLOORS: Wall tile drops and breaks floor tile. Grout also drips. Always complete walls — including grout — before starting the floor.",
          "LAYOUT: Find the center of each wall and snap a plumb vertical line. Find the visual center vertically and snap a horizontal level line. ALL tile layout is based on these lines — not the floor or ceiling (which are never truly level).",
          "Start one grout joint ABOVE the shower pan. Set a temporary ledger board (a straight 1×3 screwed horizontally at your starting line) to support the first course.",
          "BACK-BUTTER large tiles (12\"+): apply thinset to the wall with the notched trowel AND apply a flat skim coat to the tile back. This ensures 95%+ mortar contact in a shower — minimum required by tile industry standards.",
          "Press tile firmly and work the trowel ridges by moving the tile slightly. Use a rubber mallet to fully embed each tile. Check level and plumb every 3–4 tiles — small errors compound quickly.",
          "Cut tiles with the wet saw for wall and corner cuts. Schluter Jolly trim at any raw edge (niche openings, where tile ends at the glass door frame, etc.) — it's the professional way to finish an edge without caulking bare tile.",
          "GROUT: Wait 24 hours after last thinset. Mix grout to peanut butter thickness. Force into joints diagonally with grout float. Wait 15–20 min. Sponge off with a barely damp sponge in circles, wringing it out completely between passes. Polish the haze off with a dry cloth in 1 hour.",
          "SILICONE (not grout) at all plane-change joints: floor-to-wall, inside corners, where tile meets pan. These joints WILL crack if grouted — they must be caulked with color-matched 100% silicone."
        ],
        videos:[
          {l:"How to Tile a Shower — Complete Beginner Guide",u:"https://www.youtube.com/results?search_query=how+to+tile+shower+walls+complete+beginners+guide+diy"},
          {l:"Grouting Tile for Beginners — Full Walkthrough",u:"https://www.youtube.com/results?search_query=how+to+grout+shower+tile+beginners+diy+full+walkthrough"}
        ]
      },
      {
        id:"t5_3", title:"Thinset & Install Bathroom Floor Tile Over Schluter Ditra", est:180,
        badges:[{c:"b-teal",t:"Tile Work"},{c:"b-red",t:"Unmodified Thinset Over Ditra"}],
        tools:["Floor porcelain tile (matching or complementary to wall tile)","UNMODIFIED thinset (Versabond, Kerabond — required over Ditra)","1/4\"×3/16\" V-notch trowel (same as Ditra install) OR 3/16\"×5/32\" U-notch","Tile spacers + rubber mallet","Tile wet saw","Grout float + grout sponge","Toilet flange extension ring (if new floor is higher than existing flange)"],
        steps:[
          "UNMODIFIED thinset is required over Ditra. Modified thinset prevents the uncoupling membrane from functioning. Check your bag every time.",
          "Find center of the bathroom floor, snap perpendicular layout lines. Dry-fit a row in both directions to check cuts at walls — adjust layout to avoid tiny slivers (less than half a tile) at visible walls.",
          "Apply unmodified thinset, filling the Ditra waffle cups and building up. Lift a tile after setting to verify 95%+ coverage on the back — if you see mostly trowel ridges, back-butter the tile too.",
          "Set tiles with rubber mallet taps. Level against adjacent tiles — NO rocking, no high spots.",
          "TOILET FLANGE: If the new tile floor is higher than the top of the existing toilet flange, install a flange extension ring BEFORE setting tile around it. The toilet base must sit on the finished tile floor.",
          "Grout and silicone-seal all plane-change joints as with wall tile. Spray-apply grout sealer over the entire floor after grout cures (72 hours). Apply sealer every 1–2 years going forward."
        ],
        videos:[
          {l:"Tiling a Bathroom Floor Over Schluter Ditra",u:"https://www.youtube.com/results?search_query=how+to+install+floor+tile+over+schluter+ditra+diy+tutorial"}
        ]
      }
    ]
  },
  {
    id:6, emoji:"✅", title:"Phase 6 — Bathroom Finish & Fixtures", color:"#22C55E",
    tasks:[
      {
        id:"t6_1", title:"Reinstall Vanity, New Toilet & All Bathroom Fixtures", est:320,
        badges:[{c:"b-green",t:"Finish Work"}],
        tools:["Wax ring (or wax-free seal like Fernco — easier for beginners)","New toilet bolt set","Silicone (clear, GE Supreme)","Plumber's putty (for faucet base)","New supply lines (12\" braided stainless — always replace these)","P-trap PVC kit (1.5\")","Teflon tape","Strap wrench","Basin wrench","Level"],
        steps:[
          "TOILET: Set flange extension ring if needed. Place wax ring on the flange (not on the toilet). Lower toilet straight down onto bolts — once wax contacts the flange, do NOT wiggle or rock it. Hand-tighten nuts, then wrench just to snug. Over-tightening cracks the porcelain base. Connect supply line. Caulk the toilet base perimeter on three sides — leave the back uncaulked so any future leak is visible.",
          "VANITY: Move the saved vanity back into position. Reconnect P-trap drain (hand-tighten slip-joint nuts + just a quarter turn with wrench). Attach both supply lines with Teflon tape on the threads. Open shutoff valves slowly, check for drips at every connection.",
          "SHOWER FIXTURES: Install showerhead arm into the drop-ell with Teflon tape. Install handle trim per manufacturer — usually a set screw under a decorative cap. Do not over-torque chrome fittings.",
          "ACCESSORIES ON PLASTER (towel bars, toilet paper holder, etc.): Use Snaptoggle anchors — the best for plaster. Drill hole to correct size, insert toggle, pull back and tighten. These hold 50–100 lbs in plaster. Standard drywall anchors tear through plaster immediately.",
          "FINAL CAULK: 100% silicone bead where vanity meets wall, where toilet base meets floor (3 sides), where any fixture flange meets tile."
        ],
        videos:[
          {l:"How to Install a Toilet — Complete DIY Guide",u:"https://www.youtube.com/results?search_query=how+to+install+toilet+wax+ring+diy+beginners+complete"},
          {l:"How to Install a Bathroom Vanity (Connect Plumbing)",u:"https://www.youtube.com/results?search_query=how+to+install+bathroom+vanity+plumbing+connection+diy"}
        ]
      },
      {
        id:"t6_2", title:"Install Glass Sliding Shower Door & Caulk", est:180,
        badges:[{c:"b-green",t:"Finish Work"}],
        tools:["Glass sliding shower door kit: DreamLine Encore or similar semi-frameless (~$150–250 on Amazon)","Masonry/tile drill bit (1/4\" carbide-tipped)","Level (2')","100% clear silicone (GE Supreme or Dow 795)","Drill + screwdriver","Painter's tape (for drilling guide on tile)","Hacksaw (to cut track to width)"],
        steps:[
          "Measure your opening three times: at top, middle, and bottom. Use the smallest measurement. Most standard sliding doors are adjustable ±1\".",
          "DreamLine, KOHLER Levity, or similar semi-frameless kits are the sweet spot for DIY. Fully frameless glass ($400+) typically requires professional installation.",
          "Dry-fit the bottom track first: no caulk, just set in place. Check for level — shim if needed with a thin spacer.",
          "Mark and drill wall-jamb mounting holes through tile using a carbide masonry bit at LOW drill speed. Place an X of painter's tape on the tile first — this prevents the bit from skating across the surface.",
          "Apply 100% silicone under the bottom track, set permanently, press firmly.",
          "Install vertical side jambs according to kit instructions — these must be plumb (use your level). Drill mounting holes through tile into cement board, anchor with provided hardware.",
          "Hang door panels on the track and adjust top rollers for smooth, even sliding.",
          "Final silicone: inside edge of bottom track where it meets the pan, both jamb-to-tile joints. Smooth with a wet finger. Cure 24 hours before using the shower."
        ],
        videos:[
          {l:"How to Install a Sliding Glass Shower Door — Full DIY",u:"https://www.youtube.com/results?search_query=how+to+install+sliding+glass+shower+door+diy+full+guide"}
        ]
      },
      {
        id:"t6_3", title:"Install Medicine Cabinet & Wall Cabinet on Plaster Walls", est:80,
        badges:[{c:"b-green",t:"Finish Work"},{c:"b-amber",t:"Plaster Anchoring"}],
        tools:["Stud finder (multi-sensor type — works better on plaster)","Masonry/carbide drill bit","Snaptoggle anchors or WingIt anchors (rated for plaster, hold 50–100 lbs each)","Level (2')","Drill/driver","Oscillating tool (for recessed cutout if going recessed)"],
        steps:[
          "SURFACE vs RECESSED: Recessed cabinets require cutting into the wall and dealing with lathe strips — doable, but complicated. Surface-mount cabinets look the same from the front and are far easier. For a first install in plaster, surface mount strongly recommended.",
          "FIND STUDS IN PLASTER: Plaster is harder to read. Drag a strong neodymium magnet across the wall slowly — it will catch on lathe nails, which are driven into studs. Or use a stud finder set to deep scan. Probe with a small finish nail if needed.",
          "If you CAN hit studs: drive 2.5\" screws through the cabinet mounting rail, through plaster, into the stud. Most secure option.",
          "If studs aren't accessible at your mounting location: Snaptoggle or WingIt anchors through plaster into the lathe cavity. These are far stronger than standard toggle bolts and designed for plaster.",
          "Level marks on wall first. Pre-drill anchor holes. Have a helper hold the cabinet while you drive fasteners — plaster vibrates and cracks if you try to hold the cabinet and drill simultaneously.",
          "RECESSED option: Use oscillating tool to cut through plaster and lathe between two studs. Add horizontal blocking between studs at the top and bottom of the opening before inserting the cabinet."
        ],
        videos:[
          {l:"Mounting Heavy Objects on Plaster Walls — Anchor Guide",u:"https://www.youtube.com/results?search_query=how+to+mount+heavy+objects+plaster+walls+anchors+diy"},
          {l:"Medicine Cabinet Installation DIY",u:"https://www.youtube.com/results?search_query=how+to+install+surface+mount+medicine+cabinet+diy"}
        ]
      }
    ]
  },
  {
    id:7, emoji:"🍳", title:"Phase 7 — Kitchen Build-Out", color:"#A855F7",
    tasks:[
      {
        id:"t7_1", title:"Close Up Faux Wall — Drywall, Tape, Mud (Electrical Must Be Done First)", est:50,
        badges:[{c:"b-purple",t:"Framing"}],
        tools:["1/2\" drywall + 1-5/8\" drywall screws","Mesh drywall tape","Pre-mixed Plus 3 joint compound","6\", 10\" drywall knives","Pole sander + 120-grit screens","Primer (after sanding)"],
        steps:[
          "CRITICAL: Confirm all electrical work is complete and any required inspection has happened before closing up the wall. Take photos of every wire and conduit location with a tape measure visible in the frame.",
          "Mark blocking locations on the floor with blue painter's tape before covering — you'll need to know where they are to hang cabinets without hunting.",
          "Hang 1/2\" drywall over the frame: screws every 8\" at edges on studs, 12\" in the field. Countersink slightly.",
          "Tape all joints with mesh tape. Apply first coat of Plus 3 with a 6\" knife. Dry 24 hours. Sand. Second coat with 10\" knife feathered wider. Dry, sand. Third coat (if needed). Final sand with 120-grit on a pole sander.",
          "Confirm outlet boxes are flush with the new drywall surface — they should be within 1/4\" of flush. Use box extenders if too deep.",
          "Prime before painting. The wall surface should feel completely smooth when you run your hand across it."
        ],
        videos:[
          {l:"Hanging and Finishing Drywall for Beginners",u:"https://www.youtube.com/results?search_query=hanging+finishing+drywall+beginners+taping+mudding+diy"}
        ]
      },
      {
        id:"t7_2", title:"Kitchen Floor: SLU + Schluter Ditra + Porcelain Tile", est:350,
        badges:[{c:"b-purple",t:"Flooring"}],
        tools:["Same tools as bathroom SLU, Ditra, and tile tasks — see those for full tool lists","PEI 4 or PEI 5 rated porcelain tile for kitchen floors (harder than ceramic)"],
        steps:[
          "Kitchen floors take more abuse than bathrooms. Use PEI 4 or 5 rated porcelain only — it is harder and less porous than ceramic.",
          "Address the subfloor first: any rot, soft spots, or height differences from the removed cabinets and old adhesive need fixing before leveling.",
          "Use SLU where there are dips or unevenness from the removed spacers and adhesive. Let cure 24 hours.",
          "Install Schluter Ditra over the entire kitchen floor — same installation process as the bathroom. Critical in the kitchen for the same reasons: joist movement.",
          "LAYOUT TIP: Measure the line of sight from your main entrance. The tile layout should look intentional from there — center your layout on this sightline, not on the room's geometric center.",
          "Grout and seal the same as the bathroom floor."
        ],
        videos:[
          {l:"How to Tile a Kitchen Floor — Full Project",u:"https://www.youtube.com/results?search_query=how+to+tile+kitchen+floor+beginners+diy+full+project"}
        ]
      },
      {
        id:"t7_3", title:"Install Upper Cabinets, Base Cabinets & Countertops", est:600,
        badges:[{c:"b-purple",t:"Cabinetry"},{c:"b-amber",t:"Level is Everything"}],
        tools:["4' level — the single most important tool for this task","Stud finder + pencil","Drill/impact driver + 2.5\" and 3\" cabinet screws","Laser level (rent if possible — transforms the job)","Tape measure + pencil","Shims (lots)","Jigsaw (for counter cutouts)","Circular saw (for counter straight cuts)","Silicone (counter-to-wall joint)"],
        steps:[
          "UPPER CABINETS FIRST — always. With base cabinets out of the way, you can stand directly under the upper cabinets and work comfortably. Drips and drops hit the floor, not finished base cabinets.",
          "Mark ALL stud/blocking locations on the wall with tape on the floor before starting. Your blocking from Phase 3 makes this easy — you can drive screws anywhere along the blocking height.",
          "Snap a level line at the TOP of where the upper cabinets will be (typically 84\" from floor). Also at the BOTTOM (typically 54\" from floor). Install a temporary ledger board at the bottom line to support cabinets while hanging.",
          "Drive 2.5\" cabinet screws through the back hanging rail into studs OR blocking. Every cabinet needs at minimum 2 screws into solid wood. Screw adjacent cabinets together through their face frames.",
          "BASE CABINETS: Start at the highest floor point. Shim each cabinet to level — side-to-side AND front-to-back. Screw cabinets to each other through the face frames, then to the wall.",
          "BUDGET TIP: IKEA Sektion is the best value kitchen system on the market ($500–800 for a full kitchen). Their butcherblock counters ($100–200) look beautiful and cut easily with a circular saw. Use their free online cabinet planner first.",
          "COUNTERS: Support on all base cabinets with construction adhesive. Cut sink hole with jigsaw per the template that comes with the sink. Caulk the back counter-to-wall joint with clear silicone."
        ],
        note:"Never skip shimming base cabinets to level — your counters and appliances will be off-level permanently if the base cabinets are shimmed incorrectly.",
        videos:[
          {l:"How to Install Kitchen Cabinets — Beginners Guide",u:"https://www.youtube.com/results?search_query=how+to+install+kitchen+cabinets+beginners+step+by+step+diy"},
          {l:"Installing IKEA Kitchen Cabinets",u:"https://www.youtube.com/results?search_query=ikea+sektion+kitchen+cabinet+installation+diy+complete"}
        ]
      },
      {
        id:"t7_4", title:"Cut Sink Hole + Plumb Kitchen Sink & Dishwasher Drain", est:150,
        badges:[{c:"b-purple",t:"Plumbing"}],
        tools:["Jigsaw with reverse/downstroke blade (reduces laminate chipping)","Drill + 2-3/8\" hole saw (faucet holes)","Plumber's putty or silicone (for sink rim)","PVC P-trap kit (1.5\")","Dishwasher drain tee (drain arm with dishwasher port)","Braided stainless supply lines (12\" — always buy new)","Basin wrench","Bucket + rags","Teflon tape"],
        steps:[
          "SINK CUTOUT: Tape counter surface with masking tape where you'll cut. Use the sink's cardboard template to mark precisely. Drill a starter hole inside the cut line for the jigsaw. Cut keeping just inside the line — test fit and adjust. An exact fit is what you want.",
          "Drop-in sink: run plumber's putty or silicone around the sink rim. Drop into the cutout, tighten mounting clips from below, wipe excess.",
          "Undermount sink: silicone around the under-rim, clamp per manufacturer, cure 24 hours before using.",
          "Install the faucet in the sink BEFORE setting it into the counter — infinitely easier than working upside-down in a cabinet.",
          "PLUMBING: Connect supply lines (hot on left, cold on right). Install P-trap under drain. Use a dishwasher drain tee in the drain arm — the dishwasher drain hose connects here. Run dishwasher drain hose up in a high loop before connecting to prevent back-siphoning.",
          "Turn on water, check every connection. Hold a paper towel under each joint for 30 seconds to check for slow drips that wouldn't show up as a visible drip immediately."
        ],
        videos:[
          {l:"How to Install a Kitchen Sink — Complete DIY",u:"https://www.youtube.com/results?search_query=how+to+install+kitchen+sink+plumbing+complete+diy"},
          {l:"Kitchen Sink Drain Plumbing for Beginners (P-trap, Dishwasher)",u:"https://www.youtube.com/results?search_query=kitchen+sink+drain+plumbing+p-trap+dishwasher+connection+beginners"}
        ]
      }
    ]
  },
  {
    id:8, emoji:"🪵", title:"Phase 8 — Hardwood Floors", color:"#92400E",
    tasks:[
      {
        id:"t8_1", title:"Fix Squeaky/Saggy Floors with Break-Off Screws + Buff & Apply Oil-Based Polyurethane", est:180,
        badges:[{c:"b-amber",t:"Floors"},{c:"b-red",t:"Oil Poly Fumes — Ventilate"}],
        tools:["Squeeeeek No More kit or similar break-off screw system (~$25/pkg, covers ~300 sq ft)","Drill","Floor buffer (rent ~$40/day from Home Depot or Lowe's)","80-grit, 100-grit, 120-grit floor screening discs","Minwax Fast-Drying Polyurethane OIL-BASED (not water-based — better depth and warmth on old floors)","Lambswool applicator or synthetic paint pad (for oil poly — do NOT use a roller)","Mineral spirits (cleanup)","Shop vac + tack cloths","N95 respirator minimum — oil poly fumes are serious in an enclosed space"],
        steps:[
          "SQUEAK ELIMINATION: Walk every room slowly and mark each squeak with painter's tape. The Squeeeeek No More system uses a steel guide placed over the squeak — you drive a break-off screw through the guide into the subfloor and joist below. The screw head snaps off below the wood surface, leaving no visible mark. For the best results, locate a joist below each squeak (use a stud finder or look for nail lines in the floor).",
          "FLOOR SCREENING (not sanding): This is a light buff — not a full drum sand. You are just scuffing the existing finish so the new poly bonds. Buffer with 80-grit screens first (cuts through old finish), then 100-grit, then 120-grit. Always go WITH the grain, not across it.",
          "VACUUM EVERYTHING: Shop vac the entire floor. Then vacuum again. Then wipe with tack cloths. Even a small amount of dust trapped under oil poly is visible and permanent.",
          "OIL POLY APPLICATION: Pour a modest amount in the farthest corner. Spread with a lambswool applicator pad, working with the grain in long strokes, overlapping each pass by 50%. DO NOT over-brush — oil poly is self-leveling if left alone. Work toward the exit.",
          "Between coats: let dry 8–12 hours (oil poly is slow). Do a very light 120-grit screen by hand or buffer to knock down any dust nibs. Wipe with tack cloth. Apply next coat.",
          "3 coats minimum for a floor that will see regular use. Final coat: do NOT screen it — just clean with a tack cloth and apply.",
          "CURING: 24 hours before light foot traffic. 7 days before furniture. Do not put down rugs for 30 days — oil poly needs to fully cure before being trapped under rubber-backed rugs."
        ],
        note:"Oil-based poly produces a warm amber depth that looks stunning on 100+ year old hardwoods. Water-based poly dries clearer and faster but doesn't have the same depth. For this house, oil is the right choice.",
        videos:[
          {l:"Fix Squeaky Floors — Squeeeeek No More System",u:"https://www.youtube.com/results?search_query=squeeeeek+no+more+system+fix+squeaky+floors+diy"},
          {l:"Applying Oil-Based Polyurethane to Hardwood Floors",u:"https://www.youtube.com/results?search_query=how+to+apply+oil+based+polyurethane+hardwood+floors+beginners+diy"}
        ]
      }
    ]
  },
  {
    id:9, emoji:"🚪", title:"Phase 9 — Doors, Windows & Weatherproofing", color:"#6366F1",
    tasks:[
      {
        id:"t9_1", title:"Swap Front Door Hinges — Mortise/Notch Trim If Needed", est:25,
        badges:[{c:"b-indigo",t:"Carpentry"}],
        tools:["Chisel set (3/4\" and 1\")","Hammer","Utility knife","Screwdrivers","New hinges (match existing — typically 3.5\" or 4\" for exterior doors)","Drill + bits","Wood glue + toothpicks (for stripped holes)","Hinge pin puller or nail + hammer to tap out pins"],
        steps:[
          "DOOR REMOVAL: Tap out hinge pins from the bottom up (start at the bottom hinge pin so the door stays supported). One person can manage with a hinge pin puller. Lay the door across sawhorses.",
          "SAME-SIZE HINGE SWAP: Unscrew old hinges, position new hinge in the same mortise, screw in. Done in 10 minutes.",
          "DIFFERENT SIZE OR POSITION: Score the new hinge outline with a utility knife. Use a sharp chisel to pare out the mortise — work across the grain first, then with it. The hinge leaf should sit perfectly flush with the door edge. Take light cuts — you can remove more, not add it back.",
          "TRIM NOTCHING: If the door stop trim blocks the new hinge leaf, score with a utility knife and chisel just enough material for the hinge to lay flat against the jamb. Work in thin passes.",
          "STRIPPED SCREW HOLES (very common in old doors): Squeeze wood glue into hole, fill with toothpicks, let dry, snap off flush. Re-drive the original screw — it will bite into the new wood and hold firmly.",
          "REHANG: Set the door on the hinges, start bottom pin first. Check the gap around the entire door — should be 1/8\" even. Adjust by shimming behind a hinge leaf with a cardboard shim if the door swings or drags."
        ],
        videos:[
          {l:"How to Replace Door Hinges and Mortise a Hinge",u:"https://www.youtube.com/results?search_query=how+to+replace+door+hinges+mortise+chisel+diy+front+door"}
        ]
      },
      {
        id:"t9_2", title:"Swap Hinges on Upper Bathroom Cabinet Door", est:10,
        badges:[{c:"b-green",t:"Quick Task"}],
        tools:["Screwdrivers","New hinges (measure existing — 35mm European cup hinges or standard overlay)","Drill + 35mm Forstner bit (ONLY if switching to European cup hinges)"],
        steps:[
          "IDENTIFY YOUR HINGE TYPE first: European cup hinges (round cup drilled into door back — very common on modern-ish cabinets) vs surface/butt hinges (screwed to visible surfaces on older cabinets).",
          "EUROPEAN CUP HINGES: Press the release clip to remove. New 35mm European hinges click directly in. They are adjustable in 3 directions (in/out, up/down, side-to-side) — use these adjustments to align the door perfectly. No mortising or complicated fitting.",
          "SURFACE/BUTT HINGES: Unscrew old, screw in new at matching size. Fill old holes with toothpick-and-glue if switching to a slightly different position.",
          "UPGRADE OPTION: If the current cabinet uses old surface hinges, replacing with European cup hinges gives you far better adjustability. You just need a 35mm Forstner bit (~$8) to drill the cup hole.",
          "Check that the door closes flush, doesn't rub, and the gap is even all around. European hinges make this adjustment trivial."
        ],
        videos:[
          {l:"Replacing Cabinet Door Hinges (European & Standard)",u:"https://www.youtube.com/results?search_query=how+to+replace+cabinet+door+hinges+european+standard+diy"}
        ]
      },
      {
        id:"t9_3", title:"Replace Rotten Window Moulding + Fill Non-Removable Sill Damage", est:35,
        badges:[{c:"b-indigo",t:"Carpentry"}],
        tools:["Oscillating multi-tool (for moulding removal)","Pry bar (12\")","Utility knife","Miter saw or hand miter box + saw","Abatron WoodEpox 2-part epoxy filler (for structural rot — this is the industry standard)","Abatron LiquidWood consolidant (primer coat for rot)","Standard wood filler (Minwax) for cosmetic damage only","Paintable latex caulk","80, 120, 150-grit sandpaper + block","Nail gun (preferred) or finish nails + hammer"],
        steps:[
          "Score ALL caulk and paint lines around the rotten moulding with a utility knife before prying — this is the key step that prevents tearing off chunks of plaster.",
          "Remove rotten piece. Take it to Lowe's or Home Depot to match the profile — most old window casing is standard colonial or ranch casing (~$1–2/linear foot).",
          "Cut the new moulding to match: 45° mitered corners at the top, butt joints at the sills. Test fit dry before nailing.",
          "WINDOW SILL ROT: Probe with a screwdriver. Soft, spongy wood = structural rot. Use Abatron LiquidWood first — brush it on the soft wood, let soak in and cure (it consolidates the remaining wood into a hard surface). Then apply Abatron WoodEpox (the 2-part filler) to rebuild the shape. It carves and sands like wood and is fully paintable.",
          "COSMETIC DAMAGE ONLY (dents, old holes): Standard Minwax wood filler or paintable caulk is fine.",
          "Nail moulding in place, countersink nail holes, fill with wood filler, sand flush, caulk perimeter, prime, paint.",
          "If rot extends beyond cosmetic sill into the structural rough opening, stop and consult a carpenter — this is beyond DIY scope."
        ],
        note:"Abatron WoodEpox is $30–40 for the kit but it's the only filler that works long-term on window rot. Regular wood filler absorbs moisture and fails. One kit fixes most window sill damage.",
        videos:[
          {l:"How to Replace Window Trim/Casing — Full Guide",u:"https://www.youtube.com/results?search_query=how+to+replace+window+trim+casing+diy+beginners+guide"},
          {l:"Repairing Rotted Wood with Epoxy Filler (Abatron)",u:"https://www.youtube.com/results?search_query=repairing+rotted+wood+epoxy+filler+abatron+woodepox+diy"}
        ]
      },
      {
        id:"t9_4", title:"Install Door Sweeps, Weatherstripping, Foam Outlet Covers & Caulk All Shared Gaps", est:60,
        badges:[{c:"b-blue",t:"Smoke/Air Seal"}],
        tools:["Automatic door sweeps (heavy-duty, ~$15–25 each) for front and back doors","EPDM foam weatherstripping tape (self-adhesive 1/4\"×1\")","Foam electrical outlet and switch insulating pads (~$5 for 10pk — available at any hardware store)","Great Stuff Gaps & Cracks foam (for penetrations in shared walls)","DAP Alex Plus paintable latex caulk (visible gaps)","GE Supreme silicone (wet or high-movement areas)","Screwdrivers","Hacksaw (to cut door sweep to width)","Rubbing alcohol (to clean surfaces before adhesive)"],
        steps:[
          "DOOR SWEEPS: Automatic sweeps drop down when the door closes and retract when it opens — far more effective than static rubber sweeps for smoke/smell control. Measure door width, cut sweep to length with hacksaw, screw to the interior face of the door.",
          "WEATHERSTRIPPING: Clean door stop surface with rubbing alcohol. Peel-and-stick EPDM foam to the door stop on all three sides (top and both sides). Test closure — the foam should compress slightly for an airtight seal.",
          "OUTLET FOAM PADS: Remove each outlet and switch cover plate on exterior walls and shared-unit walls (these are the biggest air leakage paths in the unit). Place foam pad over the receptacle/switch, replace cover plate. This is one of the highest-ROI air sealing tasks you can do.",
          "SHARED WALL PENETRATIONS: Find any plumbing pipes, old conduit holes, or any other penetration through walls shared with neighbors. Stuff large gaps with backer rod, then fill with Great Stuff foam. Let cure and trim flush.",
          "BASEBOARD JOINT on shared walls: Run a bead of paintable latex caulk along the baseboard-to-floor joint on all shared walls. Smooth with a wet finger. Paint over when dry.",
          "REALITY CHECK: No amount of sealing completely eliminates smell transfer in an old shared building with a common HVAC or duct plenum. The inline carbon scrubber in the next task is your primary tool for managing this."
        ],
        videos:[
          {l:"How to Install an Automatic Door Bottom Sweep",u:"https://www.youtube.com/results?search_query=how+to+install+automatic+door+bottom+sweep+DIY"},
          {l:"How to Air Seal Your Home — Complete DIY Guide",u:"https://www.youtube.com/results?search_query=how+to+air+seal+home+weatherstripping+caulk+foam+diy+complete"}
        ]
      },
      {
        id:"t9_5", title:"Install Exhaust Window Fan (Negative Pressure) + Inline Duct Fan with Activated Carbon Scrubber", est:180,
        badges:[{c:"b-blue",t:"Ventilation"},{c:"b-amber",t:"Smoke/Odor Control"}],
        tools:["AC Infinity CLOUDLINE T4 or T6 inline fan (~$50–80 on Amazon — best value)","4\" or 6\" activated carbon filter to match fan size (~$25–40)","4\" or 6\" flexible aluminum duct (~$15 for 10ft)","Duct clamps + foil HVAC tape","Foam board or coroplast for window insert panel","Utility knife + measuring tape + pencil","Zip ties"],
        steps:[
          "NEGATIVE PRESSURE CONCEPT: An exhaust fan in a window removes air from the unit, creating slight negative pressure. This means replacement air flows IN from outside — not OUT through shared walls. Smells can't escape to neighbors through cracks when pressure pulls air inward.",
          "WINDOW INSERT PANEL: Cut foam board or coroplast (corrugated plastic sign board) to fit snugly in the window opening gap. Cut a circular hole matching your fan diameter (4\" or 6\"). This is your exhaust port.",
          "SYSTEM LAYOUT (simplest setup): Carbon filter → inline fan → flexible duct → window panel → outside. Air is pulled through the carbon (odor removed), then exhausted outside.",
          "MOUNT THE INLINE FAN: The AC Infinity CLOUDLINE hangs from ceiling hooks or sits on a shelf. Run the flexible duct from the fan outlet to your window panel hole. Use duct clamps and foil tape to seal all connections.",
          "CARBON FILTER: Attach to the fan INLET side. Pre-filter (outer foam) faces the room air. The fan pulls air through the carbon and out.",
          "SPEED CONTROLLER: AC Infinity fans include a speed controller — run at medium speed during smoking, high for 30 minutes after, then off.",
          "REPLACEMENT FILTERS: Carbon filters last 6–12 months depending on use. Pre-order a replacement filter when you install the first one.",
          "BONUS: The same fan without the carbon filter can serve as a general fresh-air exhaust in summer by simply pulling hot stale air out of the unit."
        ],
        note:"AC Infinity CLOUDLINE is the best value inline fan on the market. Quieter and more efficient than anything at a hardware store. Buy from Amazon — their warranty and support are solid.",
        videos:[
          {l:"DIY Carbon Filter + Inline Fan — Odor Control System",u:"https://www.youtube.com/results?search_query=diy+carbon+filter+inline+fan+odor+control+setup+apartment"},
          {l:"Window Exhaust Fan for Negative Pressure — Setup",u:"https://www.youtube.com/results?search_query=window+exhaust+fan+negative+pressure+apartment+setup+diy"}
        ]
      }
    ]
  },
  {
    id:10, emoji:"🖌️", title:"Phase 10 — Patching, Prep & Painting (Do Last)", color:"#EC4899",
    tasks:[
      {
        id:"t10_1", title:"Patch All Gouges with Drydex & Apply Plus 3 Joint Compound to Cracks + Skim if Desired", est:45,
        badges:[{c:"b-pink",t:"Prep Work"},{c:"b-amber",t:"Do Before Painting"}],
        tools:["DAP Drydex Spackling (pink-to-white color indicator — brilliant for beginners)","DAP Plus 3 Lightweight Joint Compound (pre-mixed, the standard choice)","6\", 8\", and 10\" drywall/taping knives","Wide putty knife (3\" and 6\")","Pole sander + 120-grit sanding screens","Sanding sponge (fine, 120-grit) for corners and detail areas","Shop vac + dust mask (N95 at minimum — plaster dust is very fine)"],
        steps:[
          "TRIAGE FIRST: Walk every room with a bright work light held at a low angle to the wall (raking light technique). This reveals every bump, ding, crack, and texture issue. Mark them all with small pieces of blue tape.",
          "DRYDEX for nail holes and small dings: Apply slightly overfilled with a putty knife. It applies pink and dries white — no guessing about dry time. Scrape flush when white. For deep holes (>1/4\"), apply two thin coats rather than one thick one.",
          "CRACKS in plaster (very common in old buildings): V-out the crack with a can opener or 5-in-1 tool to give compound something to grip. Apply Plus 3, embed mesh tape for any crack wider than a hairline, apply second coat feathered wide. Sand smooth when dry.",
          "LARGER DAMAGED AREAS: Durabond 90 (a setting-type compound that dries rock-hard) as a first coat fills deep voids and doesn't shrink much. Top with Plus 3 for final smoothing.",
          "SKIM COAT (optional but transformative for a new look): Apply a thin full-wall skim coat of Plus 3 with a 12\" knife to smooth out old texture and brush marks. This is a skill — watch tutorials first. Work in sections, feather thin, 1–2 coats. When done, walls look like fresh drywall.",
          "SANDING: Pole sander with 120-grit for walls. Hand block for detail areas and edges. DO NOT over-sand — just knock the high spots flat. Plaster/compound dust is very fine and gets everywhere — seal off finished rooms with plastic sheeting.",
          "Shop vac every surface before priming. The cleaner the surface, the better the final paint job."
        ],
        videos:[
          {l:"Skim Coating Plaster Walls — Full Beginner Guide",u:"https://www.youtube.com/results?search_query=skim+coating+plaster+walls+beginners+joint+compound+diy+full"},
          {l:"Patching Walls with Drydex and Plus 3 Joint Compound",u:"https://www.youtube.com/results?search_query=how+to+patch+walls+drydex+plus+3+joint+compound+diy"}
        ]
      },
      {
        id:"t10_2", title:"Full Paint Project: Clean → Sand/Scrape → Prime → Paint All Surfaces + Sprayer Tips + Floetrol Guide", est:380,
        badges:[{c:"b-pink",t:"Painting"},{c:"b-red",t:"Lead Protocol"},{c:"b-blue",t:"Sprayer + Floetrol"}],
        tools:["Krud Kutter (degreaser cleaner, TSP alternative — use full strength on kitchen grease)","Sponges + scrub pads","Wagner Flexio 3000 HVLP sprayer (~$80–100) or rent from Home Depot (~$40/day)","Floetrol latex paint conditioner (~$12/qt)","9\" roller frame + 1/2\" nap covers (textured plaster walls)","2.5\" angled sash brush (for cutting in and trim detail)","PRIMER: Zinsser BIN (shellac, best for old plaster stains and lead lock-in) OR Zinsser Bulls Eye 1-2-3 (water-based, easier cleanup)","WALLS/CEILINGS: Sherwin-Williams SuperPaint or Benjamin Moore Regal Select (budget: Behr Premium Plus at Home Depot, eggshell sheen)","TRIM/DOORS/BASEBOARDS: Same paint in semi-gloss, or Sherwin-Williams Emerald (more durable)","CABINETS: Benjamin Moore Advance water-based alkyd (self-leveling, dries to a HARD enamel — the best DIY cabinet paint on the market)","TOP COAT for cabinet fronts: General Finishes High Performance Topcoat (water-based poly, flat or satin sheen)","N100 respirator for sanding, N95 for spraying","6-mil plastic sheeting + FrogTape (better paint line than blue tape)","Drop cloths (canvas preferred over plastic — less sliding)","Paint strainer bags (mandatory for sprayer use)"],
        steps:[
          "LEAD PAINT PROTOCOL (pre-1978 building): Treat all paint as lead-containing unless tested negative. WET SANDING ONLY — mist water onto surface before sanding. Never dry sand lead paint. N100 respirator when sanding. HEPA vacuum all dust. Isolate work areas with plastic. Wash hands, change clothes before leaving the work area.",
          "STEP 1 — REMOVE DOORS AND CABINET FRONTS: Number each door in pencil inside the hinge area. Remove all cabinet doors and drawers. Spraying or painting doors FLAT on sawhorses produces a far better, drip-free finish than painting them hung.",
          "STEP 2 — KRUD KUTTER CLEAN: Mix 1:1 with water for walls. Full strength for kitchen cabinets and any greasy surfaces. Wipe ALL surfaces to be painted — walls, ceilings, trim, doors, cabinet boxes and fronts. This removes grease, smoke residue, and old wax that prevents primer from bonding. A wipe with clean water after is good practice but not required.",
          "STEP 3 — SCRAPE AND WET SAND BLEMISHES: Any remaining paint chips or rough areas: lightly wet sand with 120-grit on a block. Goal is adhesion prep, not stripping.",
          "STEP 4 — PRIME EVERYTHING: Zinsser BIN (shellac-based) is ideal for plaster — bonds to everything, blocks stains (water stains, smoke, crayon, mystery stains from 100 years of life), dries in 45 min. Thin slightly with denatured alcohol for spraying. Zinsser Bulls Eye 1-2-3 is the water-based alternative — easier cleanup but slightly less powerful on problem surfaces. Prime ALL surfaces: plaster, new drywall patches (especially these), trim, cabinet boxes, and doors.",
          "STEP 5 — FLOETROL: Floetrol is a latex paint conditioner that slows drying, improves flow, and reduces brush and roller marks. FOR BRUSH/ROLLER: add 8–10 oz per gallon. FOR SPRAYER: add up to 12–14 oz per gallon to improve atomization and reduce tip clogging. ALWAYS strain thinned paint through a paint strainer bag before putting in the sprayer. DO NOT use Floetrol with oil-based paints — use Penetrol for oil-based.",
          "STEP 6 — SPRAYER TIPS: Practice on cardboard — every paint + sprayer combo needs tuning. Start with lower pressure. Test pattern: should be an even ellipse, not a banana (too low pressure) or a circle (too high). Hold 8–12\" from surface. Move at a consistent speed — don't slow at the edges. Overlap each pass by 50%. Keep the gun perpendicular to the surface at all times. MASK EVERYTHING not being painted — overspray drifts far in still air. Clean the sprayer thoroughly after every use — dried paint in the tip ruins a sprayer.",
          "STEP 7 — PAINT ORDER: Ceilings FIRST (flat white). Then walls. Then trim and baseboards (cut in after walls are dry). For cabinets: boxes first, then doors on sawhorses.",
          "DIFFERENT PAINTS FOR DIFFERENT SURFACES: Ceilings = flat/matte (hides imperfections). Walls = eggshell (cleanable, some sheen). Trim + baseboards + door frames = satin or semi-gloss (more durable, wipeable). Cabinet boxes = satin (semi-gloss is fine too). Cabinet FRONTS = Benjamin Moore Advance (this paint is in a category by itself for cabinets — self-leveling, dries to a hard factory-like finish after 2 weeks of curing).",
          "STEP 8 — TOP COAT CABINET FRONTS: After Advance is fully cured (minimum 7 days, ideally 2 weeks), apply 2 thin coats of General Finishes High Performance Topcoat with a foam roller. This adds a hard, protective clear layer and gives more depth and gloss. Sand lightly with 320-grit between coats.",
          "STEP 9 — REHANG: Only after paint is fully cured. Reinstall cabinet doors (adjust European hinges for perfect alignment). Reinstall hardware. Add felt pads to all furniture feet."
        ],
        note:"What you may be missing: (1) Always prime bare joint compound patches with an extra primer coat — bare mud flashes (looks dull) through paint. (2) Sand cabinet surfaces with 220-grit between coats of Advance. (3) Advance looks rough for 72 hours — it needs 2 weeks to fully cure and harden. Judge it at 2 weeks, not at 2 days. (4) Rent a sprayer before committing to owning one — one day of use will tell you if it fits your workflow.",
        videos:[
          {l:"How to Paint a Room Like a Pro — Complete Guide",u:"https://www.youtube.com/results?search_query=how+to+paint+a+room+like+a+pro+complete+guide+beginners"},
          {l:"Benjamin Moore Advance Cabinet Paint — How to Apply",u:"https://www.youtube.com/results?search_query=benjamin+moore+advance+cabinet+paint+how+to+apply+diy"},
          {l:"HVLP Sprayer Tips for Beginners",u:"https://www.youtube.com/results?search_query=hvlp+paint+sprayer+beginners+tips+settings+diy"},
          {l:"Floetrol — What It Does and How Much to Add",u:"https://www.youtube.com/results?search_query=floetrol+paint+conditioner+what+it+does+how+much+add+diy"}
        ]
      }
    ]
  }
];

let completed = new Set(JSON.parse(localStorage.getItem('reno_done')||'[]'));
let actuals = JSON.parse(localStorage.getItem('reno_actual')||'{}');
let userNotes = JSON.parse(localStorage.getItem('reno_notes')||'{}');
let openPhases = new Set(JSON.parse(localStorage.getItem('reno_phases')||'[]'));
let openTasks = new Set(JSON.parse(localStorage.getItem('reno_tasks')||'[]'));
let customTasks = JSON.parse(localStorage.getItem('reno_custom_tasks')||'{}');

let targetPhaseIdForNewTask = null;

function save(){
  localStorage.setItem('reno_done', JSON.stringify([...completed]));
  localStorage.setItem('reno_actual', JSON.stringify(actuals));
  localStorage.setItem('reno_notes', JSON.stringify(userNotes));
  localStorage.setItem('reno_phases', JSON.stringify([...openPhases]));
  localStorage.setItem('reno_tasks', JSON.stringify([...openTasks]));
  localStorage.setItem('reno_custom_tasks', JSON.stringify(customTasks));
}

function getPhaseTasks(phaseId) {
  const phase = PHASES.find(p => p.id === phaseId);
  const baseTasks = phase ? phase.tasks :[];
  const customs = customTasks[phaseId] || [];
  return [...baseTasks, ...customs];
}

function getAllTasks() {
  return PHASES.flatMap(p => getPhaseTasks(p.id));
}

// ================================================================
// EXPORT / IMPORT BACKUPS
// ================================================================
function exportData() {
  const data = {
    done: [...completed], actuals: actuals, notes: userNotes,
    phases: [...openPhases], tasks: [...openTasks], customTasks: customTasks
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `reno_backup_${new Date().toISOString().split('T')[0]}.json`;
  a.click();
}

function importData(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const data = JSON.parse(e.target.result);
      completed = new Set(data.done ||[]);
      actuals = data.actuals || {};
      userNotes = data.notes || {};
      openPhases = new Set(data.phases ||[]);
      openTasks = new Set(data.tasks ||[]);
      customTasks = data.customTasks || {};
      save();
      initApp();
      alert("Data successfully imported!");
    } catch(err) {
      alert("Invalid backup file format.");
    }
  };
  reader.readAsText(file);
}

// ================================================================
// STATS & MATH
// ================================================================
function updateStats() {
  const allTasks = getAllTasks();
  const total = allTasks.length;
  const done = allTasks.filter(t => completed.has(t.id)).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  const doneEstBudget = allTasks.filter(t => completed.has(t.id)).reduce((s,t) => s + (t.est || 0), 0);
  const totalActual = Object.values(actuals).reduce((s,v) => s + (parseFloat(v) || 0), 0);
  
  const projectedTotalCost = allTasks.reduce((sum, t) => {
    return sum + (actuals[t.id] !== undefined ? actuals[t.id] : (t.est || 0));
  }, 0);
  const remaining = 5000 - projectedTotalCost;

  document.getElementById('stat-done').textContent = `${done} / ${total}`;
  document.getElementById('stat-est-used').textContent = '$' + doneEstBudget.toLocaleString();
  document.getElementById('stat-actual').textContent = '$' + Math.round(totalActual).toLocaleString();
  
  const remEl = document.getElementById('stat-remaining');
  remEl.textContent = '$' + Math.round(remaining).toLocaleString();
  remEl.style.color = remaining < 0 ? 'var(--red)' : remaining < 500 ? 'var(--amber)' : 'var(--green)';

  document.getElementById('overall-pct').textContent = pct + '%';
  document.getElementById('overall-bar').style.width = pct + '%';
}

function updatePhaseProgressUI(pid) {
  const tasks = getPhaseTasks(pid);
  const total = tasks.length;
  const done = tasks.filter(t => completed.has(t.id)).length;
  const estTotal = tasks.reduce((s,t) => s + (t.est || 0), 0);
  const phasePct = total > 0 ? Math.round((done / total) * 100) : 0;

  const progEl = document.getElementById(`phase-prog-${pid}`);
  if (progEl) progEl.textContent = `${done} / ${total} TASKS DONE`;

  const estEl = document.getElementById(`phase-est-${pid}`);
  if (estEl) estEl.textContent = `EST: $${estTotal}`;

  const pctEl = document.getElementById(`phase-pct-${pid}`);
  if (pctEl) pctEl.textContent = `${phasePct}%`;
}

// ================================================================
// TARGETED UI TOGGLES
// ================================================================
function togglePhase(pid) {
  if (openPhases.has(pid)) openPhases.delete(pid); else openPhases.add(pid);
  save();
  const body = document.getElementById(`phase-body-${pid}`);
  const chev = document.getElementById(`phase-chevron-${pid}`);
  if(body) body.classList.toggle('hidden');
  if(chev) chev.classList.toggle('open');
}

function toggleTask(tid) {
  if (openTasks.has(tid)) openTasks.delete(tid); else openTasks.add(tid);
  save();
  const detail = document.getElementById(`task-detail-${tid}`);
  const btn = document.getElementById(`det-btn-${tid}`);
  if(detail && btn) {
    if (openTasks.has(tid)) {
      detail.classList.remove('hidden');
      btn.textContent = '▲ Hide';
    } else {
      detail.classList.add('hidden');
      btn.textContent = '▼ Details';
    }
  }
}

function toggleDone(tid, phaseId) {
  if (completed.has(tid)) completed.delete(tid); else completed.add(tid);
  save();
  updateStats();
  updatePhaseProgressUI(phaseId);

  const row = document.getElementById(`task-row-${tid}`);
  const box = document.getElementById(`check-box-${tid}`);
  if (row && box) {
    if (completed.has(tid)) {
      row.classList.add('done');
      box.classList.add('checked');
      box.innerHTML = `<svg width="12" height="12" viewBox="0 0 12 12"><polyline points="1.5,6 4.5,9 10.5,3" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    } else {
      row.classList.remove('done');
      box.classList.remove('checked');
      box.innerHTML = '';
    }
  }
}

function updateActual(tid, val, estValue) {
  const cleanVal = val.replace(/[^0-9.]/g, '');
  if (cleanVal === '') {
    delete actuals[tid];
  } else {
    actuals[tid] = parseFloat(cleanVal) || 0;
  }
  save();
  updateStats();

  const input = document.getElementById(`actual-input-${tid}`);
  if (input) {
    input.value = cleanVal;
    if (actuals[tid] !== undefined && actuals[tid] > estValue) {
      input.classList.add('over-budget');
    } else {
      input.classList.remove('over-budget');
    }
  }
}

function updateNote(tid, val) {
  userNotes[tid] = val;
  save();
}

// ================================================================
// ADD CUSTOM TASK
// ================================================================
function openAddTaskModal(pid) {
  targetPhaseIdForNewTask = pid;
  document.getElementById('newTaskTitle').value = '';
  document.getElementById('newTaskEst').value = '';
  document.getElementById('addTaskDialog').showModal();
}

function saveCustomTask() {
  const title = document.getElementById('newTaskTitle').value.trim();
  const est = parseInt(document.getElementById('newTaskEst').value) || 0;
  if (!title) return alert("Task title required.");

  if (!customTasks[targetPhaseIdForNewTask]) customTasks[targetPhaseIdForNewTask] =[];
  
  const newId = `c_${Date.now()}`;
  customTasks[targetPhaseIdForNewTask].push({
    id: newId, title: title, est: est, custom: true,
    badges: [{c: "b-purple", t: "Custom"}]
  });
  
  save();
  document.getElementById('addTaskDialog').close();
  initApp();
}

function resetAll() {
  if (!confirm('Reset all progress, notes, custom tasks, and budget data?')) return;
  completed.clear(); actuals = {}; userNotes = {}; customTasks = {}; openPhases = new Set(); openTasks = new Set();
  save();
  initApp();
}

// ================================================================
// RENDER
// ================================================================
function esc(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

function renderTask(task, phaseId) {
  const isDone = completed.has(task.id);
  const isOpen = openTasks.has(task.id);
  const actualVal = actuals[task.id] !== undefined ? actuals[task.id] : '';
  const isOver = actuals[task.id] > task.est;
  
  const badges = (task.badges||[]).map(b => `<span class="badge ${b.c}">${b.t}</span>`).join('');
  const steps = (task.steps||[]).map((s,i) => `
    <div class="step-item">
      <div class="step-num">${i+1}</div>
      <div class="step-text">${esc(s)}</div>
    </div>`).join('');
  
  const tools = (task.tools||[]).map(t => `<span class="tool-chip">🔧 ${esc(t)}</span>`).join('');
  const videos = (task.videos||[]).map(v => `<a href="${v.u}" target="_blank" class="vid-link">▶ ${esc(v.l)}</a>`).join('');
  const note = task.note ? `<div class="note-box">💡 ${esc(task.note)}</div>` : '';
  const userNoteVal = userNotes[task.id] || '';

  const detailHTML = `
    <div id="task-detail-${task.id}" class="task-detail ${isOpen ? '' : 'hidden'}">
      ${steps ? `<div class="detail-section"><div class="detail-label">Steps</div>${steps}</div>` : ''}
      ${tools ? `<div class="detail-section"><div class="detail-label">Tools Needed</div><div>${tools}</div></div>` : ''}
      ${videos ? `<div class="detail-section"><div class="detail-label">Video Tutorials</div><div>${videos}</div></div>` : ''}
      ${note}
      <div style="margin-top:20px;">
        <div class="detail-label">Personal Notes / Receipts</div>
        <textarea class="notes-textarea" placeholder="Save contractor numbers, material SKUs, or receipt links here..." onchange="updateNote('${task.id}', this.value)">${esc(userNoteVal)}</textarea>
      </div>
    </div>`;

  return `
  <div>
    <div id="task-row-${task.id}" class="task-row ${isDone ? 'done' : ''}">
      <button type="button" id="check-box-${task.id}" class="check-box ${isDone ? 'checked' : ''}" onclick="toggleDone('${task.id}', ${phaseId})">
        ${isDone ? '<svg width="12" height="12" viewBox="0 0 12 12"><polyline points="1.5,6 4.5,9 10.5,3" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ''}
      </button>

      <div class="task-title-group">
        <div class="task-title-text">${esc(task.title)}</div>
        <div>${badges}</div>
      </div>

      <div class="budget-group">
        <div class="budget-item">
          <div class="budget-label">EST</div>
          <div class="budget-est">$${task.est}</div>
        </div>
        <div class="budget-item">
          <div class="budget-label">ACTUAL</div>
          <input type="text" inputmode="decimal" placeholder="$0" value="${actualVal}" id="actual-input-${task.id}"
            class="budget-input ${isOver ? 'over-budget' : ''}"
            onblur="updateActual('${task.id}', this.value, ${task.est})"
            onkeydown="if(event.key === 'Enter'){this.blur();}">
        </div>
        <button type="button" class="det-btn" id="det-btn-${task.id}" onclick="toggleTask('${task.id}')">
          ${isOpen ? '▲ Hide' : '▼ Details'}
        </button>
      </div>
    </div>
    ${detailHTML}
  </div>`;
}

function renderPhases() {
  const container = document.getElementById('phases-container');
  container.innerHTML = PHASES.map(phase => {
    const tasks = getPhaseTasks(phase.id);
    const isOpen = openPhases.has(phase.id);
    const total = tasks.length;
    const done = tasks.filter(t => completed.has(t.id)).length;
    const estTotal = tasks.reduce((s,t) => s + (t.est || 0), 0);
    const phasePct = total > 0 ? Math.round((done / total) * 100) : 0;

    const taskListHTML = tasks.map(t => renderTask(t, phase.id)).join('');

    return `
    <div class="phase-card">
      <button type="button" class="phase-header" onclick="togglePhase(${phase.id})">
        <div class="phase-color-bar" style="background:${phase.color};"></div>
        <span class="phase-emoji">${phase.emoji}</span>
        
        <div class="phase-title-group">
          <div class="bebas phase-title" style="color:${phase.color};">${esc(phase.title)}</div>
          <div class="phase-stats">
            <span id="phase-prog-${phase.id}">${done} / ${total} TASKS DONE</span>
            <span>•</span>
            <span id="phase-est-${phase.id}">EST: $${estTotal}</span>
          </div>
        </div>
        
        <div class="phase-right">
          <div class="bebas phase-pct" id="phase-pct-${phase.id}">${phasePct}%</div>
          <div class="chevron ${isOpen ? 'open' : ''}" id="phase-chevron-${phase.id}">▼</div>
        </div>
      </button>

      <div id="phase-body-${phase.id}" class="${isOpen ? '' : 'hidden'}">
        ${taskListHTML}
        <button class="add-task-btn" onclick="openAddTaskModal(${phase.id})">+ Add Custom Task</button>
      </div>
    </div>`;
  }).join('');
}

function initApp() {
  updateStats();
  renderPhases();
}

document.addEventListener('DOMContentLoaded', initApp);