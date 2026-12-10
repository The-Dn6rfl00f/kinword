// Real photos (objects, animals, places only; no real people): lead images of English Wikipedia articles, free licenses. Checked by eye.
const PHOTOS = {
"Balder": {
"u": "https://upload.wikimedia.org/wikipedia/commons/e/ea/Each_arrow_overshot_his_head_by_Elmer_Boyd_Smith.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
"t": "Baldr"
},
"Bifrost": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Heimdall_an_der_Himmelsbr%C3%BCcke.jpg/330px-Heimdall_an_der_Himmelsbr%C3%BCcke.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Bifröst"
},
"Brage": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Idunn_and_Bragi_by_Blommer.jpg/330px-Idunn_and_Bragi_by_Blommer.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Bragi"
},
"Erik den røde": {
"u": "https://upload.wikimedia.org/wikipedia/commons/7/73/Eric_the_Red.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
"t": "Erik the Red"
},
"Fenrisulven": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Tullstorpstenen%2C_DR_271%2CTullstorp_1-1%2C_Runristning_%28cropped%29.jpg/330px-Tullstorpstenen%2C_DR_271%2CTullstorp_1-1%2C_Runristning_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Fenrir"
},
"Frigg": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Frigg_by_Doepler.jpg/330px-Frigg_by_Doepler.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Frigg"
},
"Frøy": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Frej_R%C3%A4llinge.jpg/330px-Frej_R%C3%A4llinge.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Freyr"
},
"Frøya": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Freyja_and_the_Necklace_by_James_Doyle_Penrose%2C_1890.jpg/330px-Freyja_and_the_Necklace_by_James_Doyle_Penrose%2C_1890.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Freyja"
},
"Gokstadskipet": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Gokstadskipet1.jpg/330px-Gokstadskipet1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Gokstad ship"
},
"Gungnir": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Del_av_hj%C3%A4lm_vendel_vendeltid_m%C3%B6jligen_oden.jpg/330px-Del_av_hj%C3%A4lm_vendel_vendeltid_m%C3%B6jligen_oden.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Gungnir"
},
"Harald Hårfagre": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Flateyjarbok_Haraldr_Halfdan_2.jpg/330px-Flateyjarbok_Haraldr_Halfdan_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Harald Fairhair"
},
"Heimdall": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Nils_Asplund_-_Heimdal.jpg/330px-Nils_Asplund_-_Heimdal.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Heimdall"
},
"Hel": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Hel_%281889%29_by_Johannes_Gehrts.jpg/330px-Hel_%281889%29_by_Johannes_Gehrts.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Hel (mythological being)"
},
"Helheim": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Odin_rides_to_Hel.jpg/330px-Odin_rides_to_Hel.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Hel (location)"
},
"Hugin og Munin": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Del_av_hj%C3%A4lm_vendel_vendeltid_m%C3%B6jligen_oden.jpg/330px-Del_av_hj%C3%A4lm_vendel_vendeltid_m%C3%B6jligen_oden.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Huginn and Muninn"
},
"Idunn": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Ydun_%281858%29_by_H._W._Bissen_-_angle.jpg/330px-Ydun_%281858%29_by_H._W._Bissen_-_angle.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Iðunn"
},
"Jotunheim": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Kulturen_-_Riesin_Holdrykka.jpg/330px-Kulturen_-_Riesin_Holdrykka.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Jötunheimr"
},
"Jupiter": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Jupiter_OPAL_2024.png/330px-Jupiter_OPAL_2024.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Jupiter"
},
"Leiv Eiriksson": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Leif_Erikson_Statue%2C_Duluth_%2815290644106%29.jpg/330px-Leif_Erikson_Statue%2C_Duluth_%2815290644106%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Leif Erikson"
},
"Lindisfarne": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Holy_Island_Sunrise_%28again%29_%2815064111624%29.jpg/330px-Holy_Island_Sunrise_%28again%29_%2815064111624%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Lindisfarne"
},
"Loke": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Processed_SAM_loki.jpg/330px-Processed_SAM_loki.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Loki"
},
"Melkeveien": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/ESO-VLT-Laser-phot-33a-07.jpg/330px-ESO-VLT-Laser-phot-33a-07.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Milky Way"
},
"Merkur": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Mercury_in_true_color.jpg/330px-Mercury_in_true_color.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Mercury (planet)"
},
"Midgardsormen": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Ragnarok_-_Louis_Moe_%2817006%29_-_cropped_%28cropped%29.png/330px-Ragnarok_-_Louis_Moe_%2817006%29_-_cropped_%28cropped%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Jörmungandr"
},
"Mjølner": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Claes_Kurck_Sk%C3%A5ne_hammer_-_HST_DIG55488_original_%28cropped%29.jpg/330px-Claes_Kurck_Sk%C3%A5ne_hammer_-_HST_DIG55488_original_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Mjölnir"
},
"Neptun": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Neptune_Voyager2_color_calibrated.png/330px-Neptune_Voyager2_color_calibrated.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Neptune"
},
"Njord": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/AM_738_4to%2C_36r%2C_BW_Nj%C3%B6r%C3%B0r.jpeg/330px-AM_738_4to%2C_36r%2C_BW_Nj%C3%B6r%C3%B0r.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Njörðr"
},
"Norner": {
"u": "https://thumb.wikimedia.org/wikipedia/en/thumb/0/08/Nornorna_vid_Urdarbrunnen.jpg/330px-Nornorna_vid_Urdarbrunnen.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Norns"
},
"Odin": {
"u": "https://upload.wikimedia.org/wikipedia/commons/1/1d/Georg_von_Rosen_-_Oden_som_vandringsman%2C_1886_%28Odin%2C_the_Wanderer%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
"t": "Odin"
},
"Olav Tryggvason": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Olav_Tryggvasson_mynt.jpg/330px-Olav_Tryggvasson_mynt.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Olaf Tryggvason"
},
"Olav den hellige": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Olav_der_Heilige07.jpg/330px-Olav_der_Heilige07.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Olaf Haraldsson"
},
"Osebergskipet": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Osebergskipet_2016.jpg/330px-Osebergskipet_2016.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Oseberg ship"
},
"Oslo": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Nationaltheatret_evening.jpg/330px-Nationaltheatret_evening.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Oslo"
},
"Pluto": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Pluto_in_True_Color_-_High-Res.png/330px-Pluto_in_True_Color_-_High-Res.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Pluto"
},
"Ragnarok": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Stave_church_Urnes%2C_craving_detail_1.jpg/330px-Stave_church_Urnes%2C_craving_detail_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Ragnarök"
},
"Saturn": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Saturn_global_view_from_Cassini%2C_rings_open_Better_Colour.png/330px-Saturn_global_view_from_Cassini%2C_rings_open_Better_Colour.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Saturn"
},
"Skade": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Skadi_Hunting_in_the_Mountains_by_H._L._M.jpg/330px-Skadi_Hunting_in_the_Mountains_by_H._L._M.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Skaði"
},
"Sleipner": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Tj%C3%A4ngvide_bildsten_-_Historiska_museet_-_108203_HST_-_14081_%28cropped%29.jpg/330px-Tj%C3%A4ngvide_bildsten_-_Historiska_museet_-_108203_HST_-_14081_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Sleipnir"
},
"TV": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Cptvdisplay.jpg/330px-Cptvdisplay.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Television"
},
"Tor": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/A_painting_by_Max_Friedrich_Koch_-_Donar-Thor.jpg/330px-A_painting_by_Max_Friedrich_Koch_-_Donar-Thor.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Thor"
},
"Ty": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Tyr_and_Fenrir-John_Bauer_%28cropped%29.jpg/330px-Tyr_and_Fenrir-John_Bauer_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Týr"
},
"Uranus": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Uranus_Voyager2_color_calibrated.png/330px-Uranus_Voyager2_color_calibrated.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Uranus"
},
"Valhall": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Walhalla_%281896%29_by_Max_Br%C3%BCckner.jpg/330px-Walhalla_%281896%29_by_Max_Br%C3%BCckner.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Valhalla"
},
"Valkyrjer": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Historiska_museet_043.jpg/330px-Historiska_museet_043.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Valkyrie"
},
"Venus": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Venus_from_Mariner_10.jpg/330px-Venus_from_Mariner_10.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Venus"
},
"Vidar": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Vidar_by_Collingwood.jpg/330px-Vidar_by_Collingwood.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Víðarr"
},
"adventskrans": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Adventskranz_Dettelbach3.jpg/330px-Adventskranz_Dettelbach3.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Advent wreath"
},
"agurk": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/ARS_cucumber.jpg/330px-ARS_cucumber.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Cucumber"
},
"albue": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Elbow_on_gray_background.jpg/330px-Elbow_on_gray_background.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Elbow"
},
"alver": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/%C3%84ngs%C3%A4lvor_-_Nils_Blomm%C3%A9r_1850.jpg/330px-%C3%84ngs%C3%A4lvor_-_Nils_Blomm%C3%A9r_1850.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Elf"
},
"ambulanse": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Stockholm%2C_ambulans%2C_2014%2C_21.jpg/330px-Stockholm%2C_ambulans%2C_2014%2C_21.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Ambulance"
},
"and": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Bucephala-albeola-010.jpg/330px-Bucephala-albeola-010.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Duck"
},
"ankel": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Ankle.jpg/330px-Ankle.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Ankle"
},
"ansikt": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Human_faces.jpg/330px-Human_faces.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Face"
},
"ape": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Ubud_Monkey_Family.jpg/330px-Ubud_Monkey_Family.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Monkey"
},
"appelsin": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Oranges_-_whole-halved-segment.jpg/330px-Oranges_-_whole-halved-segment.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Orange (fruit)"
},
"arm": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Extended_arm.jpg/330px-Extended_arm.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Arm"
},
"asteroide": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/243_ida_crop.jpg/330px-243_ida_crop.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Asteroid"
},
"astronaut": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Bruce_McCandless_II_during_EVA_in_1984.jpg/330px-Bruce_McCandless_II_during_EVA_in_1984.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Astronaut"
},
"avis": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/NYTimes-Page1-11-11-1918.jpg/330px-NYTimes-Page1-11-11-1918.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Newspaper"
},
"baby": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/The_newborn_baby_in_men.jpg/330px-The_newborn_baby_in_men.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Infant"
},
"badeand": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Rubber_duckies_So_many_ducks.jpg/330px-Rubber_duckies_So_many_ducks.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Rubber duck"
},
"badekar": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Clawfoot_bathtub.jpg/330px-Clawfoot_bathtub.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Bathtub"
},
"bakepulver": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/BakingPowder.jpg/330px-BakingPowder.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Baking powder"
},
"baker": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/USS_John_C._Stennis_baker.jpg/330px-USS_John_C._Stennis_baker.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Baker"
},
"bakeri": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Belgium_2013_%2811620905224%29.jpg/330px-Belgium_2013_%2811620905224%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Bakery"
},
"bakke": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Uliveti_monte_cinto.JPG/330px-Uliveti_monte_cinto.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Hill"
},
"balkong": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Overzicht_van_het_bovenste_deel_van_de_voorgevel_met_dakkapel_%28kajuit%29_en_balkon_-_Groningen_-_20387674_-_RCE.jpg/330px-Overzicht_van_het_bovenste_deel_van_de_voorgevel_met_dakkapel_%28kajuit%29_en_balkon_-_Groningen_-_20387674_-_RCE.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Balcony"
},
"ball": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Many_balls.jpg/330px-Many_balls.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Ball"
},
"ballong": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Congrats_bqt.jpg/330px-Congrats_bqt.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Balloon"
},
"bamse": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Teddy_bear_early_1900s_-_Smithsonian_Museum_of_Natural_History.jpg/330px-Teddy_bear_early_1900s_-_Smithsonian_Museum_of_Natural_History.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Teddy bear"
},
"banan": {
"u": "https://upload.wikimedia.org/wikipedia/commons/d/de/Bananavarieties.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
"t": "Banana"
},
"barn": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Children_of_Bihar_2026_%281%29.jpg/330px-Children_of_Bihar_2026_%281%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Child"
},
"barnehage": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Kindergarten_is_fun_%282908834379%29.jpg/330px-Kindergarten_is_fun_%282908834379%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Kindergarten"
},
"barnevogn": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Baby_pram.jpg/330px-Baby_pram.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Baby transport"
},
"batteri": {
"u": "https://upload.wikimedia.org/wikipedia/commons/3/3b/Batteries.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
"t": "Electric battery"
},
"bekk": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/%D0%A6%D0%B2%D1%80%D1%86%D0%BA%D0%B0_2_PPRP001.jpg/330px-%D0%A6%D0%B2%D1%80%D1%86%D0%BA%D0%B0_2_PPRP001.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Stream"
},
"belte": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Germany_Belt-and-Buckle-02.jpg/330px-Germany_Belt-and-Buckle-02.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Belt (clothing)"
},
"bensinstasjon": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Mattoon_Service_Station_%28pre-fabricated%29%2C_angle_view%2C_National_%26_Washington_Boulevards%2C_Culver_City%2C_California_LOC_37555778230.jpg/330px-Mattoon_Service_Station_%28pre-fabricated%29%2C_angle_view%2C_National_%26_Washington_Boulevards%2C_Culver_City%2C_California_LOC_37555778230.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Filling station"
},
"bibliotek": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/SanDiegoCityCollegeLearningResource_-_bookshelf.jpg/330px-SanDiegoCityCollegeLearningResource_-_bookshelf.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Library"
},
"bie": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Tetragonula_carbonaria_%2814521993792%29.jpg/330px-Tetragonula_carbonaria_%2814521993792%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Bee"
},
"bil": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/White_Toyota_Corolla_sedan_in_San_Jose_California_dllu.jpg/330px-White_Toyota_Corolla_sedan_in_San_Jose_California_dllu.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Car"
},
"bjørk": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Betula_pendula_001.jpg/330px-Betula_pendula_001.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Birch"
},
"bjørn": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/2010-kodiak-bear-1.jpg/330px-2010-kodiak-bear-1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Brown bear"
},
"blad": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Lisc_lipy.jpg/330px-Lisc_lipy.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Leaf"
},
"bleie": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Disposablediaper.JPG/330px-Disposablediaper.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Diaper"
},
"blomst": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Magnolia_grandiflora_-_flower_1.jpg/330px-Magnolia_grandiflora_-_flower_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Flower"
},
"blåbær": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Blueberries.jpg/330px-Blueberries.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Blueberry"
},
"bok": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Gutenberg_Bible%2C_Lenox_Copy%2C_New_York_Public_Library%2C_2009._Pic_01.jpg/330px-Gutenberg_Bible%2C_Lenox_Copy%2C_New_York_Public_Library%2C_2009._Pic_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Book"
},
"bolle": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Sesame_seed_hamburger_buns.jpg/330px-Sesame_seed_hamburger_buns.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Bun"
},
"bolt": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Bolt-with-nut.jpg/330px-Bolt-with-nut.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Bolt (fastener)"
},
"bonde": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Woman_at_work%2C_Gujarat.jpg/330px-Woman_at_work%2C_Gujarat.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Farmer"
},
"bord": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Beautiful_Baroque_gilded_table_from_the_Cinquantenaire_Museum_%28Bruxelles%2C_Belgium%29.jpg/330px-Beautiful_Baroque_gilded_table_from_the_Cinquantenaire_Museum_%28Bruxelles%2C_Belgium%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Table (furniture)"
},
"brannbil": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Dublin_Fire_Brigade_Pump_Ladder_D32.jpg/330px-Dublin_Fire_Brigade_Pump_Ladder_D32.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Fire engine"
},
"brannmann": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/FiremenFightBurningBarn.jpg/330px-FiremenFightBurningBarn.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Firefighter"
},
"brannslukker": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Wheeled_fire_extinguisher.jpg/330px-Wheeled_fire_extinguisher.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Fire extinguisher"
},
"briller": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/2023_Okulary_korekcyjne.jpg/330px-2023_Okulary_korekcyjne.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Glasses"
},
"bro": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Bridge_Alcantara.JPG/330px-Bridge_Alcantara.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Bridge"
},
"brokkoli": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Broccoli_and_cross_section_edit.jpg/330px-Broccoli_and_cross_section_edit.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Broccoli"
},
"bryllup": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Hindu_wedding_rituals_b_%28cropped%29.jpg/330px-Hindu_wedding_rituals_b_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Wedding"
},
"brynje": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Cotte_de_Maille%2C_El_Bayadh%2C_Alg%C3%A9rie%2C_17%C3%A8me_si%C3%A8cle.jpg/330px-Cotte_de_Maille%2C_El_Bayadh%2C_Alg%C3%A9rie%2C_17%C3%A8me_si%C3%A8cle.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Chain mail"
},
"brød": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Korb_mit_Br%C3%B6tchen.JPG/330px-Korb_mit_Br%C3%B6tchen.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Bread"
},
"bue": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Guinea_Fowl_Hunter_%2849109425873%29.jpg/330px-Guinea_Fowl_Hunter_%2849109425873%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Bow and arrow"
},
"bukse": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Trousers-colourisolated.jpg/330px-Trousers-colourisolated.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Trousers"
},
"bursdag": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Delicious_Birthday_Cake_%2814346969741%29.jpg/330px-Delicious_Birthday_Cake_%2814346969741%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Birthday cake"
},
"buss": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/LTZ1328-19-20241030-160332.jpg/330px-LTZ1328-19-20241030-160332.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Bus"
},
"butikk": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Stop%26Shop.jpg/330px-Stop%26Shop.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Supermarket"
},
"by": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Camille_Pissarro_-_Boulevard_Montmartre%2C_Spring_-_Google_Art_Project.jpg/330px-Camille_Pissarro_-_Boulevard_Montmartre%2C_Spring_-_Google_Art_Project.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "City"
},
"bål": {
"u": "https://upload.wikimedia.org/wikipedia/commons/0/0f/Campfire_Pinecone.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
"t": "Campfire"
},
"båt": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Motorboat_at_Kankaria_lake.JPG/330px-Motorboat_at_Kankaria_lake.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Boat"
},
"bær": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Berberis_thunbergii_berries.jpg/330px-Berberis_thunbergii_berries.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Berry"
},
"bærbar PC": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Laptop_collage.jpg/330px-Laptop_collage.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Laptop"
},
"bølge": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/2006-01-14_Surface_waves.jpg/330px-2006-01-14_Surface_waves.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Wave"
},
"bøtte": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Gotland-Bottarve_Museumshof_07.jpg/330px-Gotland-Bottarve_Museumshof_07.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Bucket"
},
"dal": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Salta-VallesCalchaquies-P3140151.JPG/330px-Salta-VallesCalchaquies-P3140151.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Valley"
},
"deig": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Dough.jpg/330px-Dough.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Dough"
},
"delfin": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Tursiops_truncatus_01.jpg/330px-Tursiops_truncatus_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Dolphin"
},
"do": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Toilet_photo.jpg/330px-Toilet_photo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Toilet"
},
"drage": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Kitesflying.jpg/330px-Kitesflying.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Kite"
},
"drikkehorn": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Drinkhoorn_roordahuizum.JPG/330px-Drinkhoorn_roordahuizum.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Drinking horn"
},
"drone": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/MQ-9_Reaper_UAV_%28cropped%29.jpg/330px-MQ-9_Reaper_UAV_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Unmanned aerial vehicle"
},
"druer": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Grapes%2C_Rostov-on-Don%2C_Russia.jpg/330px-Grapes%2C_Rostov-on-Don%2C_Russia.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Grape"
},
"dukke": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Poup%C3%A9e_c_1870.jpg/330px-Poup%C3%A9e_c_1870.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Doll"
},
"dunjakke": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Adidas_Helionic_Down_Jacket.jpg/330px-Adidas_Helionic_Down_Jacket.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Down jacket"
},
"dusj": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/IMG_Duschender.jpg/330px-IMG_Duschender.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Shower"
},
"dverger": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Two_V%C3%B6lusp%C3%A1_Dwarves_by_Fr%C3%B8lich.jpg/330px-Two_V%C3%B6lusp%C3%A1_Dwarves_by_Fr%C3%B8lich.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Dwarf (folklore)"
},
"dyne": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/La_cama_deshecha_%282724466831%29.jpg/330px-La_cama_deshecha_%282724466831%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Duvet"
},
"dyrepark": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Columbus_Zoo_-_51284624854.jpg/330px-Columbus_Zoo_-_51284624854.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Zoo"
},
"dyrlege": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Surgery_performed_on_a_domestic_cat.jpg/330px-Surgery_performed_on_a_domestic_cat.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Veterinarian"
},
"edderkopp": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Araneus_diadematus_%28Clerck%2C_1757%29.JPG/330px-Araneus_diadematus_%28Clerck%2C_1757%29.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Spider"
},
"egg": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Huevo_frito.jpg/330px-Huevo_frito.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Eggs as food"
},
"ekorn": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Squirrel_posing.jpg/330px-Squirrel_posing.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Red squirrel"
},
"elefant": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/African_Bush_Elephant.jpg/330px-African_Bush_Elephant.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Elephant"
},
"elektriker": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/US_Navy_040902-N-7683J-003_Electrician%27s_Mate_3rd_Class_Tayo_Gbadebo_from_Lagos%2C_Nigeria%2C_rewires_the_motor_from_an_Aqueous_Film_Forming_Foam_%28AFFF%29_Sprinkler_System%27s_pump.jpg/330px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Electrician"
},
"elg": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Alaska_moose.jpg/330px-Alaska_moose.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Moose"
},
"elv": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Pirogue_running_on_the_Mekong_at_golden_hour_between_Don_Det_and_Don_Khon_Laos.jpg/330px-Pirogue_running_on_the_Mekong_at_golden_hour_between_Don_Det_and_Don_Khon_Laos.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "River"
},
"eng": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Blumenwiese_bei_Obermaiselstein05.jpg/330px-Blumenwiese_bei_Obermaiselstein05.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Meadow"
},
"eple": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Pink_lady_and_cross_section.jpg/330px-Pink_lady_and_cross_section.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Apple"
},
"familie": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Sauk_Indian_family_by_Frank_Rinehart_1899.jpg/330px-Sauk_Indian_family_by_Frank_Rinehart_1899.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Family"
},
"fargestift": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Crayones_cera.jpg/330px-Crayones_cera.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Crayon"
},
"fargestifter": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Crayones_cera.jpg/330px-Crayones_cera.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Crayon"
},
"finger": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Human_fingers_both_sides_2.jpg/330px-Human_fingers_both_sides_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Finger"
},
"fiske": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Stilts_fishermen_Sri_Lanka_02.jpg/330px-Stilts_fishermen_Sri_Lanka_02.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Fishing"
},
"fisker": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Belgian_Fishermen_in_the_British_Fishing_Village_of_Brixham%2C_Devon_in_1944_TR1868.jpg/330px-Belgian_Fishermen_in_the_British_Fishing_Village_of_Brixham%2C_Devon_in_1944_TR1868.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Fisherman"
},
"fiskestang": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Fishing_Rods.jpg/330px-Fishing_Rods.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Fishing rod"
},
"fjell": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Mount_Elbert_and_horses.jpg/330px-Mount_Elbert_and_horses.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Mountain"
},
"fjernkontroll": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Nuon-N2000-Remote-Control.jpg/330px-Nuon-N2000-Remote-Control.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Remote control"
},
"fly": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/United_Airlines_Boeing_777-200_Meulemans.jpg/330px-United_Airlines_Boeing_777-200_Meulemans.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Airplane"
},
"flyplass": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Airport_infrastructure.png/330px-Airport_infrastructure.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Airport"
},
"forsker": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Pierre_and_Marie_Curie.jpg/330px-Pierre_and_Marie_Curie.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Scientist"
},
"fot": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Foot_on_white_background.jpg/330px-Foot_on_white_background.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Foot"
},
"fotball": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Football_in_Bloomington%2C_Indiana%2C_1995.jpg/330px-Football_in_Bloomington%2C_Indiana%2C_1995.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Association football"
},
"frisør": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Frisoerin_%28fcm%29.jpg/330px-Frisoerin_%28fcm%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Hairdresser"
},
"frosk": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Red-eyed_Leaf_Frog_%2849661076226%29.jpg/330px-Red-eyed_Leaf_Frog_%2849661076226%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Frog"
},
"frost": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Saint-Amant_16_Gel%C3%A9e_blanche_2008.jpg/330px-Saint-Amant_16_Gel%C3%A9e_blanche_2008.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Frost"
},
"fugl": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Kleiber_Flug.jpg/330px-Kleiber_Flug.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Bird"
},
"fullmåne": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/FullMoon2020.jpg/330px-FullMoon2020.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Full moon"
},
"furu": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Skuleskogen_pine.jpg/330px-Skuleskogen_pine.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Pinus sylvestris"
},
"gaffel": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Assorted_forks.jpg/330px-Assorted_forks.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Fork"
},
"galakse": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/NGC_4414_%28NASA-med%29.jpg/330px-NGC_4414_%28NASA-med%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Galaxy"
},
"gardin": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Gordijnen_aan_venster.JPG/330px-Gordijnen_aan_venster.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Curtain"
},
"gate": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Typical_Street_In_The_Royal_Borough_Of_Kensington_And_Chelsea_In_London.jpg/330px-Typical_Street_In_The_Royal_Borough_Of_Kensington_And_Chelsea_In_London.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Street"
},
"gave": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Prezenty_EXP_096_%28ubt%29.JPG/330px-Prezenty_EXP_096_%28ubt%29.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Gift"
},
"geit": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Hausziege_04.jpg/330px-Hausziege_04.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Goat"
},
"genser": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Selburose-sweater.jpg/330px-Selburose-sweater.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Sweater"
},
"gitar": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/GuitareClassique5.png/330px-GuitareClassique5.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Guitar"
},
"gjær": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/S_cerevisiae_under_DIC_microscopy.jpg/330px-S_cerevisiae_under_DIC_microscopy.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Yeast"
},
"glass": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Drinkware.jpg/330px-Drinkware.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "List of glassware"
},
"glidelås": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Coil_plastic_and_metal_zippers.jpg/330px-Coil_plastic_and_metal_zippers.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Zipper"
},
"gløgg": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Gl%C3%B6gi_2.jpg/330px-Gl%C3%B6gi_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Glögg"
},
"godteri": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Candy_in_Damascus.jpg/330px-Candy_in_Damascus.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Candy"
},
"gran": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Kuusk_Keila-Paldiski_rdt_%C3%A4%C3%A4res.jpg/330px-Kuusk_Keila-Paldiski_rdt_%C3%A4%C3%A4res.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Picea abies"
},
"gren": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Branches_%28DSC_0326%29.jpg/330px-Branches_%28DSC_0326%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Branch"
},
"gress": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Junges_Gras.jpg/330px-Junges_Gras.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Grass"
},
"grill": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Grilling.jpg/330px-Grilling.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Barbecue grill"
},
"gris": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Pig_farm_Vampula_1.jpg/330px-Pig_farm_Vampula_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Pig"
},
"gryte": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Pots_for_sale_in_Kenya.jpg/330px-Pots_for_sale_in_Kenya.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Cooking pot"
},
"gull": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Gold-crystals.jpg/330px-Gold-crystals.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Gold"
},
"gulrot": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Vegetable-Carrot-Bundle-wStalks.jpg/330px-Vegetable-Carrot-Bundle-wStalks.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Carrot"
},
"gulv": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Parquet_flooring_in_Mus%C3%A9e_des_arts_d%C3%A9coratifs_de_Strasbourg.jpg/330px-Parquet_flooring_in_Mus%C3%A9e_des_arts_d%C3%A9coratifs_de_Strasbourg.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Floor"
},
"gummistøvler": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Sievi_Boots_%282%29.jpg/330px-Sievi_Boots_%282%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Wellington boot"
},
"gutt": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Smiling_little_boy_of_Laos.jpg/330px-Smiling_little_boy_of_Laos.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Boy"
},
"gynge": {
"u": "https://upload.wikimedia.org/wikipedia/commons/a/a9/MoSchaukel.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
"t": "Swing (seat)"
},
"hage": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Brooklyn_Botanic_Garden_New_York_May_2015_010.jpg/330px-Brooklyn_Botanic_Garden_New_York_May_2015_010.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Garden"
},
"hageslange": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Garden_hose.jpg/330px-Garden_hose.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Garden hose"
},
"hai": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Corl0207_%2828225976491%29.jpg/330px-Corl0207_%2828225976491%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Shark"
},
"hake": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Crane3chin.png/330px-Crane3chin.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Chin"
},
"hals": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Structure_of_Adam%27s_apple.png/330px-Structure_of_Adam%27s_apple.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Neck"
},
"hamburger": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/RedDot_Burger.jpg/330px-RedDot_Burger.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Hamburger"
},
"hammer": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Magnum_25116_claw_hammer_%28cropped%2C_dust_removed%29.jpg/330px-Magnum_25116_claw_hammer_%28cropped%2C_dust_removed%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Hammer"
},
"hansker": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Centre_de_Documentaci%C3%B3_Museu_T%C3%A8xtil_de_Terrassa-_Reserves-_Teixits-_Guants002.JPG/330px-Centre_de_Documentaci%C3%B3_Museu_T%C3%A8xtil_de_Terrassa-_Reserves-_Teixits-_Guants002.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Glove"
},
"hare": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Scrub_Hare_%28Lepus_saxatilis%29_close-up_%2830544290256%29_%282%29.jpg/330px-Scrub_Hare_%28Lepus_saxatilis%29_close-up_%2830544290256%29_%282%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Hare"
},
"hav": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Pacific_Ocean_as_viewed_from_GOES-18_on_September_23%2C_2023.jpg/330px-Pacific_Ocean_as_viewed_from_GOES-18_on_September_23%2C_2023.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Ocean"
},
"havn": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Jebel_Ali_Port_2_Imresolt.jpg/330px-Jebel_Ali_Port_2_Imresolt.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Harbor"
},
"helikopter": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/VH-SUF_Taking_Off.jpg/330px-VH-SUF_Taking_Off.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Helicopter"
},
"hengekøye": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Hammock11.jpg/330px-Hammock11.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Hammock"
},
"hest": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Nokota_Horses_cropped.jpg/330px-Nokota_Horses_cropped.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Horse"
},
"hette": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Beyond_the_fog_%28Unsplash%29.jpg/330px-Beyond_the_fog_%28Unsplash%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Hood (headgear)"
},
"hjelm": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/A_Wide_Variety_Of_Helmets.png/330px-A_Wide_Variety_Of_Helmets.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Helmet"
},
"hodetelefoner": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/S%C5%82uchawki_referencyjne_K-701_firmy_AKG.jpg/330px-S%C5%82uchawki_referencyjne_K-701_firmy_AKG.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Headphones"
},
"honning": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Runny_hunny.jpg/330px-Runny_hunny.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Honey"
},
"hotell": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Livorno_-_Hotel_Palazzo_-_2025-09-29_20-09-38_001.jpg/330px-Livorno_-_Hotel_Palazzo_-_2025-09-29_20-09-38_001.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Hotel"
},
"hud": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Elephant_skin_%283689577529%29.jpg/330px-Elephant_skin_%283689577529%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Skin"
},
"hund": {
"u": "https://upload.wikimedia.org/wikipedia/commons/0/06/Blue_merle_koolie_short_coat_heading_sheep_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
"t": "Dog"
},
"hus": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Katsura_Imperial_Villa_in_Spring.jpg/330px-Katsura_Imperial_Villa_in_Spring.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "House"
},
"hval": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Southern_right_whale.jpg/330px-Southern_right_whale.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Whale"
},
"hylle": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Atifells_de_cuina_andalusins%2C_Museu_Arqueol%C3%B2gic_Municipal_d%27Alcoi.JPG/330px-Atifells_de_cuina_andalusins%2C_Museu_Arqueol%C3%B2gic_Municipal_d%27Alcoi.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Shelf (storage)"
},
"hytte": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Norskfolkemuseum_1.jpg/330px-Norskfolkemuseum_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Log cabin"
},
"hånd": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Hand%2C_fingers_-_back.jpg/330px-Hand%2C_fingers_-_back.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Hand"
},
"håndkle": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Zusammengelegte_Handt%C3%BCcher.jpg/330px-Zusammengelegte_Handt%C3%BCcher.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Towel"
},
"høne": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Male_and_female_chicken_sitting_together.jpg/330px-Male_and_female_chicken_sitting_together.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Chicken"
},
"høyttaler": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Electrodynamic-loudspeaker.png/330px-Electrodynamic-loudspeaker.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Loudspeaker"
},
"ild": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Large_bonfire.jpg/330px-Large_bonfire.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Fire"
},
"ingeniør": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Kitty_Joyner_-_Electrical_Engineer_-_GPN-2000-001933.jpg/330px-Kitty_Joyner_-_Electrical_Engineer_-_GPN-2000-001933.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Engineer"
},
"innsjø": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Lake_Idro_Italy_2005-08-16.jpg/330px-Lake_Idro_Italy_2005-08-16.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Lake"
},
"is": {
"u": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Vanilla_Ice_Cream_Cone_at_Camp_Manitoulin.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
"t": "Ice cream"
},
"isbjørn": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Polar_Bear_-_Alaska_%28cropped%29.jpg/330px-Polar_Bear_-_Alaska_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Polar bear"
},
"isbre": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Geikie_Plateau_Glacier.JPG/330px-Geikie_Plateau_Glacier.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Glacier"
},
"jakke": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Jacket2-1.jpg/330px-Jacket2-1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Jacket"
},
"jarl": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Haakon_jarls_saga_-_Haakon_Gunnhild_-_C._Krohg.jpg/330px-Haakon_jarls_saga_-_Haakon_Gunnhild_-_C._Krohg.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Jarl"
},
"jente": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Young_girl_smiling_in_sunshine_%282%29.jpg/330px-Young_girl_smiling_in_sunshine_%282%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Girl"
},
"joggesko": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Air_Jordan_1_Banned.jpg/330px-Air_Jordan_1_Banned.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Sneakers"
},
"jordbær": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Garden_strawberry_%28Fragaria_%C3%97_ananassa%29_single2.jpg/330px-Garden_strawberry_%28Fragaria_%C3%97_ananassa%29_single2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Strawberry"
},
"jorden": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Meteosat-12-fci-march-equinox-2025-noon.jpg/330px-Meteosat-12-fci-march-equinox-2025-noon.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Earth"
},
"jotner": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Kulturen_-_Riesin_Holdrykka.jpg/330px-Kulturen_-_Riesin_Holdrykka.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Jötunn"
},
"julekalender": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Geheimnis_der_Weihnacht3.tiff/lossy-page1-500px-Geheimnis_der_Weihnacht3.tiff.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Advent calendar"
},
"julekort": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Gl%C3%A6delig_Jul%2C_ca_1906.jpg/330px-Gl%C3%A6delig_Jul%2C_ca_1906.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Christmas card"
},
"julemarked": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Christkindlesmarkt_nuernberg.jpg/330px-Christkindlesmarkt_nuernberg.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Christmas market"
},
"juletre": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/A1_Christmas_Tree_photo.jpg/330px-A1_Christmas_Tree_photo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Christmas tree"
},
"kafé": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Caf%C3%A9_de_Flore.jpg/330px-Caf%C3%A9_de_Flore.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Coffeehouse"
},
"kajakk": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Mohammad_Abubakar_Durrani_with_Kayak_paddlers_Pakistan_in_snow_training_2012_%28Hanna_Lake%29.jpg/330px-Mohammad_Abubakar_Durrani_with_Kayak_paddlers_Pakistan_in_snow_training_2012_%28Hanna_Lake%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Kayak"
},
"kakao": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/After_The_St._Patrick%27s_Parade_Late_Lunch_%40_Lemon%2C_Dawson_Street%2C_Dublin%2C_Rep._Of_Ireland_A_Fine_Tradition%21_%286992614913%29.jpg/330px-After_The_St._Patrick%27s_Parade_Late_Lunch_%40_Lemon%2C_Dawson_Street%2C_Dublin%2C_Rep._Of_Ireland_A_Fine_Tradition%21_%286992614913%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Hot chocolate"
},
"kake": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Pound_layer_cake.jpg/330px-Pound_layer_cake.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Cake"
},
"kamera": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/LEI0440_Leica_IIIf_chrom_-_Sn._580566_1951-52-M39_Blitzsynchron_front_view-6531_hf-.jpg/330px-LEI0440_Leica_IIIf_chrom_-_Sn._580566_1951-52-M39_Blitzsynchron_front_view-6531_hf-.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Camera"
},
"kanelbolle": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Cinnamon_roll_in_Stockholm.jpg/330px-Cinnamon_roll_in_Stockholm.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Cinnamon roll"
},
"kanin": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Oryctolagus_cuniculus_Rcdo.jpg/330px-Oryctolagus_cuniculus_Rcdo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Rabbit"
},
"kano": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Morris-canoe-600.jpg/330px-Morris-canoe-600.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Canoe"
},
"kardemomme": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/02017_0119_Kardamom%2C_Winter_in_den_Beskiden.jpg/330px-02017_0119_Kardamom%2C_Winter_in_den_Beskiden.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Cardamom"
},
"kart": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/World_Map_1689.JPG/330px-World_Map_1689.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Map"
},
"katt": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Siam_lilacpoint.jpg/330px-Siam_lilacpoint.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Cat"
},
"kinn": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Cheek.jpg/330px-Cheek.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Cheek"
},
"kino": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Ptuj%2C_city_cinema.jpg/330px-Ptuj%2C_city_cinema.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Movie theater"
},
"kirke": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Husby-Sjuhundra_kyrka.jpg/330px-Husby-Sjuhundra_kyrka.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Church (building)"
},
"kjeks": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/2ChocolateChipCookies.jpg/330px-2ChocolateChipCookies.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Cookie"
},
"kjeledress": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Women_at_War_1939_-_1945_TR2835.jpg/330px-Women_at_War_1939_-_1945_TR2835.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Boilersuit"
},
"kjeller": {
"u": "https://upload.wikimedia.org/wikipedia/commons/6/6b/Basement-after.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
"t": "Basement"
},
"kjole": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Afternoon_ensemble_MET_63.212a-b_CP4.jpg/330px-Afternoon_ensemble_MET_63.212a-b_CP4.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Dress"
},
"kjæledyr": {
"u": "https://upload.wikimedia.org/wikipedia/commons/0/06/Blue_merle_koolie_short_coat_heading_sheep_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
"t": "Dog"
},
"kjøkken": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Julie_child_kitchen.jpg/330px-Julie_child_kitchen.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Kitchen"
},
"kjøleskap": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Open_refrigerator_with_food_at_night.jpg/330px-Open_refrigerator_with_food_at_night.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Refrigerator"
},
"kjøtt": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/FoodMeat.jpg/330px-FoodMeat.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Meat"
},
"kjøttkaker": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Soup_with_meatballs-01.jpg/330px-Soup_with_meatballs-01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Meatball"
},
"klem": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Wedding_hugs.jpg/330px-Wedding_hugs.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Hug"
},
"klistremerke": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Bananas_on_countertop.JPG/330px-Bananas_on_countertop.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Sticker"
},
"klokke": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Pendulum_clock_by_Jacob_Kock%2C_antique_furniture_photography%2C_IMG_0931_edit.jpg/330px-Pendulum_clock_by_Jacob_Kock%2C_antique_furniture_photography%2C_IMG_0931_edit.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Clock"
},
"klosser": {
"u": "https://upload.wikimedia.org/wikipedia/commons/2/22/Toyblocks.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
"t": "Toy block"
},
"klær": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Clothes.jpg/330px-Clothes.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Clothing"
},
"knapp": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Reserveknapper_til_Hans%27_uniform.jpg/330px-Reserveknapper_til_Hans%27_uniform.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Button"
},
"knarr": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Vidfamne2.JPG/330px-Vidfamne2.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Knarr"
},
"kne": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Human_knees.jpg/330px-Human_knees.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Knee"
},
"kniv": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Damascus_Bowie.jpg/330px-Damascus_Bowie.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Knife"
},
"koffert": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Suitcase1.jpg/330px-Suitcase1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Suitcase"
},
"komet": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Comet_Hale-Bopp_1995O1.jpg/330px-Comet_Hale-Bopp_1995O1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Comet"
},
"komfyr": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Iron_stove.jpg/330px-Iron_stove.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Kitchen stove"
},
"kompass": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/2016_Busola.JPG/330px-2016_Busola.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Compass"
},
"kongle": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Pinus_coulteri_MHNT_Cone.jpg/330px-Pinus_coulteri_MHNT_Cone.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Cone (botany)"
},
"kopp": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Cup_and_Saucer_LACMA_47.35.6a-b_%281_of_3%29.jpg/330px-Cup_and_Saucer_LACMA_47.35.6a-b_%281_of_3%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Cup"
},
"kosedyr": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Nachbildung_55PB_Steiff_Museum_Giengen.jpg/330px-Nachbildung_55PB_Steiff_Museum_Giengen.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Stuffed toy"
},
"krabbe": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Cancer_pagurus.jpg/330px-Cancer_pagurus.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Crab"
},
"krater": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Iapetus_as_seen_by_the_Cassini_probe_-_20071008.jpg/330px-Iapetus_as_seen_by_the_Cassini_probe_-_20071008.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Impact crater"
},
"krem": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Hot_chocolate_%282%29.jpg/330px-Hot_chocolate_%282%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Whipped cream"
},
"kropp": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Anatomical_Male_Figure_Showing_Heart%2C_Lungs%2C_and_Main_Arteries.jpg/330px-Anatomical_Male_Figure_Showing_Heart%2C_Lungs%2C_and_Main_Arteries.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Human body"
},
"ku": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Cow_%28Fleckvieh_breed%29_Oeschinensee_Slaunger_2009-07-07.jpg/330px-Cow_%28Fleckvieh_breed%29_Oeschinensee_Slaunger_2009-07-07.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Cattle"
},
"kunstner": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Artists_Collage.png/330px-Artists_Collage.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Artist"
},
"kvikklunsj": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Kvikk_Lunsj_front.png/330px-Kvikk_Lunsj_front.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Kvikk Lunsj"
},
"kylling": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Male_and_female_chicken_sitting_together.jpg/330px-Male_and_female_chicken_sitting_together.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Chicken"
},
"kyss": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Kiss%2C_Love_kiss%2C_Romance%2C_People_kissing%2C_Rostov-on-Don%2C_Russia.jpg/330px-Kiss%2C_Love_kiss%2C_Romance%2C_People_kissing%2C_Rostov-on-Don%2C_Russia.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Kiss"
},
"laks": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Salmo_salar.jpg/330px-Salmo_salar.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Salmon"
},
"langhus": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Moa-4.jpg/330px-Moa-4.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Longhouse"
},
"langrenn": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Trip_to_Skorafjell_1.jpg/330px-Trip_to_Skorafjell_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Cross-country skiing"
},
"lastebil": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/2001_Ford_F-250_Super_Duty_XL_regular_cab_flatbed%2C_front_left%2C_05-17-2025.jpg/330px-2001_Ford_F-250_Super_Duty_XL_regular_cab_flatbed%2C_front_left%2C_05-17-2025.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Truck"
},
"lefse": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Lefse_on_a_griddle.jpg/330px-Lefse_on_a_griddle.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Lefse"
},
"lekeplass": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Argos_playground.jpg/330px-Argos_playground.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Playground"
},
"leketøy": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Toy_car_%28AM_1996.165.95%29.jpg/330px-Toy_car_%28AM_1996.165.95%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Toy"
},
"leppe": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Lips_2023.jpg/330px-Lips_2023.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Lip"
},
"loft": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Attic_bedroom.jpg/330px-Attic_bedroom.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Attic"
},
"lomme": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Jeans_pocket_back.jpg/330px-Jeans_pocket_back.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Pocket"
},
"lommelykt": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/LED_Flashlights.jpg/330px-LED_Flashlights.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Flashlight"
},
"lundefugl": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Puffin_%28Fratercula_arctica%29.jpg/330px-Puffin_%28Fratercula_arctica%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Atlantic puffin"
},
"lykt": {
"u": "https://upload.wikimedia.org/wikipedia/commons/6/68/CNW_brakeman%27s_kerosene_lantern.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
"t": "Lantern"
},
"lyn": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Port_and_lighthouse_overnight_storm_with_lightning_in_Port-la-Nouvelle.jpg/330px-Port_and_lighthouse_overnight_storm_with_lightning_in_Port-la-Nouvelle.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Lightning"
},
"lys": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/LA2_Skultuna_kontorsljusstake.jpg/330px-LA2_Skultuna_kontorsljusstake.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Candle"
},
"lyslenke": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Rope_Lighting.jpg/330px-Rope_Lighting.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Rope light"
},
"lår": {
"u": "https://upload.wikimedia.org/wikipedia/commons/8/88/Thigh.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
"t": "Thigh"
},
"løve": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/020_The_lion_king_Snyggve_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg/330px-020_The_lion_king_Snyggve_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Lion"
},
"mage": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Abdomen-periumbilical_region.png/330px-Abdomen-periumbilical_region.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Abdomen"
},
"magnet": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Magnetite_sample_with_neodymium_magnet.jpg/330px-Magnetite_sample_with_neodymium_magnet.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Magnet"
},
"mais": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/VegCorn.jpg/330px-VegCorn.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Sweet corn"
},
"maling": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Multicolored_tempera_paints.jpg/330px-Multicolored_tempera_paints.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Paint"
},
"mandarin": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Citrus_reticulata_April_2013_Nordbaden.JPG/330px-Citrus_reticulata_April_2013_Nordbaden.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Mandarin orange"
},
"mandel": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Almonds_-_in_shell%2C_shell_cracked_open%2C_shelled%2C_blanched.jpg/330px-Almonds_-_in_shell%2C_shell_cracked_open%2C_shelled%2C_blanched.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Almond"
},
"mekaniker": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Mechanic_shop_04_%28cropped%29.jpg/330px-Mechanic_shop_04_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Mechanic"
},
"mel": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Soy_powder.jpg/330px-Soy_powder.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Flour"
},
"melk": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Glass_of_Milk_%2833657535532%29.jpg/330px-Glass_of_Milk_%2833657535532%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Milk"
},
"menneske": {
"u": "https://upload.wikimedia.org/wikipedia/commons/6/68/Akha_cropped_hires.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
"t": "Human"
},
"mikrobølgeovn": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Panasonic_NN-SD69LS_20220410.jpg/330px-Panasonic_NN-SD69LS_20220410.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Microwave oven"
},
"mikrofon": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Shure_mikrofon_55S.jpg/330px-Shure_mikrofon_55S.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Microphone"
},
"mjød": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Swedish_Mead.JPG/330px-Swedish_Mead.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Mead"
},
"mose": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Tionesta-ac-moss2.jpg/330px-Tionesta-ac-moss2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Moss"
},
"motorsykkel": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Istockphoto-114285168-612x612.jpg/330px-Istockphoto-114285168-612x612.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Motorcycle"
},
"muffins": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/NCI_Visuals_Food_Muffins.jpg/330px-NCI_Visuals_Food_Muffins.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Muffin"
},
"mus": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/3-Tasten-Maus_Microsoft.jpg/330px-3-Tasten-Maus_Microsoft.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Computer mouse"
},
"museum": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Museo_Chileno_de_Arte_Precolombino_-_2020_-_10.jpg/330px-Museo_Chileno_de_Arte_Precolombino_-_2020_-_10.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Museum"
},
"mutter": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/M4_Inbusschraube_focusstacked.jpg/330px-M4_Inbusschraube_focusstacked.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Nut (hardware)"
},
"målebånd": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Tape_Measure_25%27_Klein_Tools.jpg/330px-Tape_Measure_25%27_Klein_Tools.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Tape measure"
},
"måne": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/FullMoon2010.jpg/330px-FullMoon2010.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Moon"
},
"nakke": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Geisha-kyoto-2004-11-21.jpg/330px-Geisha-kyoto-2004-11-21.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Nape"
},
"navle": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Human_navel%2C_female.jpg/330px-Human_navel%2C_female.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Navel"
},
"niste": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/NCI_Visuals_Food_Meal_Lunch.jpg/330px-NCI_Visuals_Food_Meal_Lunch.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Packed lunch"
},
"nordlys": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Aurora_borealis_over_Eielson_Air_Force_Base%2C_Alaska.jpg/330px-Aurora_borealis_over_Eielson_Air_Force_Base%2C_Alaska.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Aurora"
},
"nudler": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Dalian_Liaoning_China_Noodlemaker-01.jpg/330px-Dalian_Liaoning_China_Noodlemaker-01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Noodles"
},
"nøkkel": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Solex_99_30_padlock_with_keys_%28DSCF2659%29.jpg/330px-Solex_99_30_padlock_with_keys_%28DSCF2659%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Lock and key"
},
"nøtter": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Caov2_002_phd.jpg/330px-Caov2_002_phd.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Nut (fruit)"
},
"oppvaskmaskin": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Dishwasher_with_dishes.JPG/330px-Dishwasher_with_dishes.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Dishwasher"
},
"ost": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/International_cheese_platters.jpg/330px-International_cheese_platters.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Cheese"
},
"panne": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Male_forehead-01_ies.jpg/330px-Male_forehead-01_ies.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Forehead"
},
"pannekake": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Foodiesfeed.com_pouring-honey-on-pancakes-with-walnuts.jpg/330px-Foodiesfeed.com_pouring-honey-on-pancakes-with-walnuts.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Pancake"
},
"paraply": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/M0354_000727-005_1.jpg/330px-M0354_000727-005_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Umbrella"
},
"park": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Halleyparknovember_b_%28cropped%29.jpg/330px-Halleyparknovember_b_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Park"
},
"pasta": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/%28Pasta%29_by_David_Adam_Kess_%28pic.2%29.jpg/330px-%28Pasta%29_by_David_Adam_Kess_%28pic.2%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Pasta"
},
"peis": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Open_fireplace_with_icon.jpg/330px-Open_fireplace_with_icon.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Fireplace"
},
"penger": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Euro_coins_and_banknotes_%28cropped%29.jpg/330px-Euro_coins_and_banknotes_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Money"
},
"pensel": {
"u": "https://upload.wikimedia.org/wikipedia/commons/3/39/Paintbrushes.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
"t": "Paintbrush"
},
"pepperkake": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Mjuk_pepparkaka_med_lingon.jpg/330px-Mjuk_pepparkaka_med_lingon.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Gingerbread"
},
"pepperkakehus": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Gingerbread_house_with_gumdrops.jpg/330px-Gingerbread_house_with_gumdrops.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Gingerbread house"
},
"piknik": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Thomas_Cole%27s_%22The_Picnic%22%2C_Brooklyn_Museum_IMG_3787.JPG/330px-Thomas_Cole%27s_%22The_Picnic%22%2C_Brooklyn_Museum_IMG_3787.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Picnic"
},
"pilot": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Lt_Mike_Hunter_1.jpg/330px-Lt_Mike_Hunter_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Aircraft pilot"
},
"pingvin": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/South_Shetland-2016-Deception_Island%E2%80%93Chinstrap_penguin_%28Pygoscelis_antarctica%29_04.jpg/330px-South_Shetland-2016-Deception_Island%E2%80%93Chinstrap_penguin_%28Pygoscelis_antarctica%29_04.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Penguin"
},
"pizza": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Pizza-3007395.jpg/330px-Pizza-3007395.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Pizza"
},
"planet": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Planet_collage_to_scale.jpg/330px-Planet_collage_to_scale.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Planet"
},
"politi": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Day_273_-_West_Midlands_Police_-_Policing_outside_the_Bullring_%288033001219%29.jpg/330px-Day_273_-_West_Midlands_Police_-_Policing_outside_the_Bullring_%288033001219%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Police officer"
},
"potet": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Patates.jpg/330px-Patates.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Potato"
},
"puslespill": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Jigsaw_puzzle_01_by_Scouten.jpg/330px-Jigsaw_puzzle_01_by_Scouten.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Jigsaw puzzle"
},
"pute": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Pillows_on_a_hotel_bed.jpg/330px-Pillows_on_a_hotel_bed.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Pillow"
},
"pynt": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Advent_Wreath_%28Broadway_United_Methodist_Church%29.jpg/330px-Advent_Wreath_%28Broadway_United_Methodist_Church%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Christmas decoration"
},
"pysj": {
"u": "https://upload.wikimedia.org/wikipedia/commons/c/c1/Muslim_girl_india1844_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
"t": "Pajamas"
},
"pære": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Pears.jpg/330px-Pears.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Pear"
},
"pølse": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Wurstplatte.jpg/330px-Wurstplatte.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Sausage"
},
"rakett": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Soyuz_TMA-9_launch.jpg/330px-Soyuz_TMA-9_launch.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Rocket"
},
"refleksvest": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Warnweste_gelb.jpg/330px-Warnweste_gelb.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "High-visibility clothing"
},
"regnbue": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Double-alaskan-rainbow.jpg/330px-Double-alaskan-rainbow.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Rainbow"
},
"regnjakke": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/David_Julian_Kirchner_%28cropped%29.jpg/330px-David_Julian_Kirchner_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Raincoat"
},
"regntøy": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/David_Julian_Kirchner_%28cropped%29.jpg/330px-David_Julian_Kirchner_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Raincoat"
},
"reinsdyr": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Reinbukken_p%C3%A5_frisk_gr%C3%B8nt_beite._-_panoramio.jpg/330px-Reinbukken_p%C3%A5_frisk_gr%C3%B8nt_beite._-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Reindeer"
},
"restaurant": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Barbieri_-_ViaSophia25668.jpg/330px-Barbieri_-_ViaSophia25668.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Restaurant"
},
"rev": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Portrait_of_a_red_fox_in_Rautas_fj%C3%A4llurskog_%284%C3%973%29.jpg/330px-Portrait_of_a_red_fox_in_Rautas_fj%C3%A4llurskog_%284%C3%973%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Red fox"
},
"ribbe": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Schweinebauch-2.jpg/330px-Schweinebauch-2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Pork belly"
},
"ring": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Roman_-_Crouching_Venus_-_Walters_421007_-_Three_Quarter.jpg/330px-Roman_-_Crouching_Venus_-_Walters_421007_-_Three_Quarter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Ring (jewellery)"
},
"ris": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/20201102.Hengnan.Hybrid_rice_Sanyou-1.6.jpg/330px-20201102.Hengnan.Hybrid_rice_Sanyou-1.6.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Rice"
},
"risgrøt": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Kheer_with_condensed_milk..JPG/330px-Kheer_with_condensed_milk..JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Rice pudding"
},
"rive": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Garden_rake_made_from_turned_pear_tree_wood%2C_made_1560%2C_Rustkammer_Museum%2C_Dresden.jpg/330px-Garden_rake_made_from_turned_pear_tree_wood%2C_made_1560%2C_Rustkammer_Museum%2C_Dresden.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Rake (tool)"
},
"ro": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Portland_Pudgy_safety_dinghy%2C_rowing.JPG/330px-Portland_Pudgy_safety_dinghy%2C_rowing.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Rowing"
},
"robot": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/HONDA_ASIMO.jpg/330px-HONDA_ASIMO.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Robot"
},
"romdrakt": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Aldrin_Apollo_11_cropped.jpg/330px-Aldrin_Apollo_11_cropped.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Space suit"
},
"romskip": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Soyuz_TMA-7_spacecraft2edit1.jpg/330px-Soyuz_TMA-7_spacecraft2edit1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Spacecraft"
},
"romstasjon": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/The_station_pictured_from_the_SpaceX_Crew_Dragon_5.jpg/330px-The_station_pictured_from_the_SpaceX_Crew_Dragon_5.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "International Space Station"
},
"rose": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Rosa_rubiginosa_1.jpg/330px-Rosa_rubiginosa_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Rose"
},
"rosiner": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Raisins_01.jpg/330px-Raisins_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Raisin"
},
"rot": {
"u": "https://upload.wikimedia.org/wikipedia/commons/a/ab/Primary_and_secondary_cotton_roots.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
"t": "Root"
},
"runer": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/CodexRunicus.jpeg/330px-CodexRunicus.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Runes"
},
"runestein": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/U_240%2C_Lingsberg.JPG/330px-U_240%2C_Lingsberg.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Runestone"
},
"rygg": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Posterior_view_of_human_female_and_male_backs_%28cropped%29.jpg/330px-Posterior_view_of_human_female_and_male_backs_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Human back"
},
"ryggsekk": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Rucksack1.jpg/330px-Rucksack1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Backpack"
},
"rørlegger": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Plumber_at_work.jpg/330px-Plumber_at_work.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Plumber"
},
"sag": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Pily_rozplatnice.jpg/330px-Pily_rozplatnice.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Saw"
},
"saks": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Standard_household_scissors.jpg/330px-Standard_household_scissors.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Scissors"
},
"salt": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Rock_salt_%28halitite%29_%28Billianwala_Salt_Member%2C_Salt_Range_Formation%2C_Ediacaran_to_Lower_Cambrian%3B_Khewra_Salt_Mine%2C_Salt_Range%2C_Pakistan%29_14.jpg/330px-Rock_salt_%28halitite%29_%28Billianwala_Salt_Member%2C_Salt_Range_Formation%2C_Ediacaran_to_Lower_Cambrian%3B_Khewra_Salt_Mine%2C_Salt_Range%2C_Pakistan%29_14.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Salt"
},
"sand": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Libya_4608_Idehan_Ubari_Dunes_Luca_Galuzzi_2007.jpg/330px-Libya_4608_Idehan_Ubari_Dunes_Luca_Galuzzi_2007.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Sand"
},
"sandaler": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Men%27s_size_10_Sandals.jpg/330px-Men%27s_size_10_Sandals.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Sandal"
},
"sandkasse": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Sandbox_Lawn_Jam_Our_Community_Place_Harrisonburg_VA_June_2008.jpg/330px-Sandbox_Lawn_Jam_Our_Community_Place_Harrisonburg_VA_June_2008.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Sandpit"
},
"sandpapir": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Schleifpapier_verschiedene_Sorten.jpg/330px-Schleifpapier_verschiedene_Sorten.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Sandpaper"
},
"sanger": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Ah_cricket_20122_%287364759010%29.jpg/330px-Ah_cricket_20122_%287364759010%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Singing"
},
"satellitt": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Two_3U_CubeSats.jpg/330px-Two_3U_CubeSats.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Satellite"
},
"sau": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Flock_of_sheep.jpg/330px-Flock_of_sheep.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Sheep"
},
"seile": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Regattafeld_vor_Laboe.jpg/330px-Regattafeld_vor_Laboe.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Sailing"
},
"sel": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Common_seal_%28Phoca_vitulina%29_2.jpg/330px-Common_seal_%28Phoca_vitulina%29_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Harbor seal"
},
"seng": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/2008-04-12_Freilichtmuseum_Detmold_%2811%29.jpg/330px-2008-04-12_Freilichtmuseum_Detmold_%2811%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Bed"
},
"servitør": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Annie_O%27Black_1973.jpg/330px-Annie_O%27Black_1973.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Waiting staff"
},
"sitron": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/P1030323.JPG/330px-P1030323.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Lemon"
},
"sjiraff": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Giraffe_Mikumi_National_Park.jpg/330px-Giraffe_Mikumi_National_Park.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Giraffe"
},
"sjokolade": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Three_Bars_%281%29.jpg/330px-Three_Bars_%281%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Chocolate"
},
"skald": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Olav_den_helliges_saga_-_Skalden_Berse_-_C._Krogh.jpg/330px-Olav_den_helliges_saga_-_Skalden_Berse_-_C._Krogh.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Skald"
},
"skateboard": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Hainerberg_Skate_Park_Now_Open_%286317086%29.jpg/330px-Hainerberg_Skate_Park_Now_Open_%286317086%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Skateboard"
},
"skiftenøkkel": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Adjustablewrenches.jpg/330px-Adjustablewrenches.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Adjustable spanner"
},
"skihopp": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/FIS_Ski_Weltcup_Titisee-Neustadt_2016_-_Peter_Prevc1.jpg/330px-FIS_Ski_Weltcup_Titisee-Neustadt_2016_-_Peter_Prevc1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Ski jumping"
},
"skilpadde": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Turtle_diversity.jpg/330px-Turtle_diversity.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Turtle"
},
"skistaver": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Anna_Haag_2011-02-28.jpg/330px-Anna_Haag_2011-02-28.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Ski pole"
},
"skje": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Soup_Spoon.jpg/330px-Soup_Spoon.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Spoon"
},
"skjegg": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Photography-wallpaper-facial-hair-man-beard-chin-moustache-human-elder-portrait-1453095.jpg/330px-Photography-wallpaper-facial-hair-man-beard-chin-moustache-human-elder-portrait-1453095.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Beard"
},
"skjerf": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/100%25_Kaschmir_Wolle_vonk_kaschmirprodukte.de.jpg/330px-100%25_Kaschmir_Wolle_vonk_kaschmirprodukte.de.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Scarf"
},
"skjold": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/The_uncivilized_races_of_men_in_all_countries_of_the_world%3B_being_a_comprehensive_account_of_their_manners_and_customs%2C_and_of_their_physical%2C_social%2C_mental%2C_moral_and_religious_characteristics._By_%2814762645001%29.jpg/330px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Shield"
},
"skjoldmøy": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Peter_Nicolai_Arbo-Hervors_d%C3%B8d.jpg/330px-Peter_Nicolai_Arbo-Hervors_d%C3%B8d.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Shield-maiden"
},
"skjorte": {
"u": "https://upload.wikimedia.org/wikipedia/commons/0/01/Charvet_shirt.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
"t": "Shirt"
},
"skjørt": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/A_girl_wearing_white_shoes_and_skirt%3B_April_2016_%2805%29.jpg/330px-A_girl_wearing_white_shoes_and_skirt%3B_April_2016_%2805%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Skirt"
},
"sklie": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/A_girl_sliding_in_Valparaiso%2C_Chile.jpg/330px-A_girl_sliding_in_Valparaiso%2C_Chile.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Playground slide"
},
"sko": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Skor_fr%C3%A5n_1700-_till_1960-talet_-_Nordiska_Museet_-_NMA.0056302.jpg/330px-Skor_fr%C3%A5n_1700-_till_1960-talet_-_Nordiska_Museet_-_NMA.0056302.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Shoe"
},
"skole": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/%D0%A8%D0%BA%D0%BE%D0%BB%D0%B0_%E2%84%962_%D0%B3._%D0%9A%D1%80%D0%B0%D1%81%D0%BD%D0%BE%D1%82%D1%83%D1%80%D1%8C%D0%B8%D0%BD%D1%81%D0%BA%D0%B0.jpg/330px-%D0%A8%D0%BA%D0%BE%D0%BB%D0%B0_%E2%84%962_%D0%B3._%D0%9A%D1%80%D0%B0%D1%81%D0%BD%D0%BE%D1%82%D1%83%D1%80%D1%8C%D0%B8%D0%BD%D1%81%D0%BA%D0%B0.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "School"
},
"skriver": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/HP_Laserjet_5_DN_1.jpg/330px-HP_Laserjet_5_DN_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Printer (computing)"
},
"skrue": {
"u": "https://upload.wikimedia.org/wikipedia/commons/4/4c/Screws.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
"t": "Screw"
},
"skrutrekker": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Screw_Driver_display.jpg/330px-Screw_Driver_display.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Screwdriver"
},
"skulder": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Left_shoulder.jpg/330px-Left_shoulder.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Shoulder"
},
"sky": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/ISS-40_Thunderheads_near_Borneo.jpg/330px-ISS-40_Thunderheads_near_Borneo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Cloud"
},
"skøyter": {
"u": "https://upload.wikimedia.org/wikipedia/commons/8/8d/Tubeskate.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
"t": "Ice skate"
},
"slange": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Trimeresurus_sabahi_fucatus%2C_Banded_pit_viper_-_Takua_Pa_District%2C_Phang-nga_Province_%2846710893582%29.jpg/330px-Trimeresurus_sabahi_fucatus%2C_Banded_pit_viper_-_Takua_Pa_District%2C_Phang-nga_Province_%2846710893582%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Snake"
},
"slott": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Panor%C3%A1mica_Oto%C3%B1o_Alc%C3%A1zar_de_Segovia.jpg/330px-Panor%C3%A1mica_Oto%C3%B1o_Alc%C3%A1zar_de_Segovia.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Castle"
},
"smil": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Little_kid_smiling..jpg/330px-Little_kid_smiling..jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Smile"
},
"smokk": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Pacifier_for_newborn%2C_2015-08-03.jpg/330px-Pacifier_for_newborn%2C_2015-08-03.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Pacifier"
},
"smør": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/%C5%A0v%C3%A9dsk%C3%BD_kol%C3%A1%C4%8D_naruby_904_%28cropped%29.JPG/330px-%C5%A0v%C3%A9dsk%C3%BD_kol%C3%A1%C4%8D_naruby_904_%28cropped%29.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Butter"
},
"snegle": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Snail.jpg/330px-Snail.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Snail"
},
"snekker": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/PalmercarpenterA.jpg/330px-PalmercarpenterA.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Carpentry"
},
"snø": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/CargoNet_Di_12_Euro_4000_L%C3%B8nsdal_-_Bolna.jpg/330px-CargoNet_Di_12_Euro_4000_L%C3%B8nsdal_-_Bolna.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Snow"
},
"snøfnugg": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Snowflake_%28lumehelves%29.jpg/330px-Snowflake_%28lumehelves%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Snowflake"
},
"snømann": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Snowman_in_Indiana_2014.jpg/330px-Snowman_in_Indiana_2014.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Snowman"
},
"sofa": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/2009-05-16_Main_office_lobby_at_Hampton_Forest_Apartments.jpg/330px-2009-05-16_Main_office_lobby_at_Hampton_Forest_Apartments.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Couch"
},
"sokker": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/HandKnittedWhiteLaceSock.jpg/330px-HandKnittedWhiteLaceSock.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Sock"
},
"solbriller": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Allef_Vinicius_2016-10-20_%28Unsplash%29_%28cropped%29.jpg/330px-Allef_Vinicius_2016-10-20_%28Unsplash%29_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Sunglasses"
},
"soldat": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/2ID_Recon_Baghdad.jpg/330px-2ID_Recon_Baghdad.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Soldier"
},
"soloppgang": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Spring_Lake%2C_New_Jersey_Beach_at_Sunrise.jpg/330px-Spring_Lake%2C_New_Jersey_Beach_at_Sunrise.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Sunrise"
},
"solsystem": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Solar_System_True_Color_EN.png/330px-Solar_System_True_Color_EN.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Solar System"
},
"sommerfugl": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Fesoj_-_Papilio_machaon_%28by%29.jpg/330px-Fesoj_-_Papilio_machaon_%28by%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Butterfly"
},
"sopp": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Sparrige_Sch%C3%BCppling_%28Pholiota_squarrosa%29.jpg/330px-Sparrige_Sch%C3%BCppling_%28Pholiota_squarrosa%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Mushroom"
},
"sort hull": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Black_hole_-_Messier_87_crop_max_res.jpg/330px-Black_hole_-_Messier_87_crop_max_res.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Black hole"
},
"sovepose": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Israel_2_021_Sleeping_Rucksack-Tourist.jpg/330px-Israel_2_021_Sleeping_Rucksack-Tourist.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Sleeping bag"
},
"soverom": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Berlin_Villa_Borsig_Tegel_asv2019-08_img09.jpg/330px-Berlin_Villa_Borsig_Tegel_asv2019-08_img09.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Bedroom"
},
"spade": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Skovl.jpg/330px-Skovl.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Shovel"
},
"sparkesykkel": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Kickboards_Jahrhunderthalle_Probe_Zauberfl%C3%B6te_04-09-03.JPG/330px-Kickboards_Jahrhunderthalle_Probe_Zauberfl%C3%B6te_04-09-03.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Kick scooter"
},
"speil": {
"u": "https://upload.wikimedia.org/wikipedia/commons/5/52/Mirror.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
"t": "Mirror"
},
"sti": {
"u": "https://upload.wikimedia.org/wikipedia/commons/b/b0/Trail_between_two_fields_%28Slovenia%2C_Selo_pri_Mirni%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
"t": "Trail"
},
"stikkontakt": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/French-power-socket.jpg/330px-French-power-socket.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "AC power plugs and sockets"
},
"stol": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Set_of_fourteen_side_chairs_MET_DP110780.jpg/330px-Set_of_fourteen_side_chairs_MET_DP110780.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Chair"
},
"storm": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Cloud_cumulonimbus_at_baltic_sea%281%29.jpg/330px-Cloud_cumulonimbus_at_baltic_sea%281%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Storm"
},
"strømpebukse": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Hosiery.jpg/330px-Hosiery.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Tights"
},
"stue": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Sittingroom-edit1.jpg/330px-Sittingroom-edit1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Living room"
},
"støvler": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Cliff_Climbers_Combat_boot_Shoes_Blast.png/330px-Cliff_Climbers_Combat_boot_Shoes_Blast.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Boot"
},
"sukker": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Sucre_blanc_cassonade_complet_rapadura.jpg/330px-Sucre_blanc_cassonade_complet_rapadura.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Sugar"
},
"suppe": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Asparagus_soup_%28spargelsuppe%29.jpg/330px-Asparagus_soup_%28spargelsuppe%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Soup"
},
"svømme": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/40._Schwimmzonen-_und_Mastersmeeting_Enns_2017_100m_Brust_Herren_USC_Traun-9897.jpg/330px-40._Schwimmzonen-_und_Mastersmeeting_Enns_2017_100m_Brust_Herren_USC_Traun-9897.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Swimming"
},
"svømmehall": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Backyardpool.jpg/330px-Backyardpool.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Swimming pool"
},
"sykehus": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Hospital-de-Bellvitge.jpg/330px-Hospital-de-Bellvitge.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Hospital"
},
"sykepleier": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Nurse_checks_blood_pressure.jpg/330px-Nurse_checks_blood_pressure.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Nursing"
},
"sykkel": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Left_side_of_Flying_Pigeon.jpg/330px-Left_side_of_Flying_Pigeon.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Bicycle"
},
"syltetøy": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Fruits_jam_variants.jpg/330px-Fruits_jam_variants.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Fruit preserves"
},
"såpe": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Handmade_soap_cropped_and_simplified.jpg/330px-Handmade_soap_cropped_and_simplified.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Soap"
},
"såpebobler": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Reflection_in_a_soap_bubble_edit.jpg/330px-Reflection_in_a_soap_bubble_edit.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Soap bubble"
},
"sølv": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Silver_crystal.jpg/330px-Silver_crystal.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Silver"
},
"t-skjorte": {
"u": "https://upload.wikimedia.org/wikipedia/commons/0/03/Woman_in_a_V-Neck_T-Shirt.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
"t": "T-shirt"
},
"taco": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/001_Tacos_de_carnitas%2C_carne_asada_y_al_pastor.jpg/330px-001_Tacos_de_carnitas%2C_carne_asada_y_al_pastor.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Taco"
},
"tak": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Tak_-_Ystad-2022.jpg/330px-Tak_-_Ystad-2022.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Roof"
},
"tallerken": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Botanical_plate_with_spray_of_fruiting_Indian_Bean_Tree_MET_DP-1687-038_%28cropped%29.jpg/330px-Botanical_plate_with_spray_of_fruiting_Indian_Bean_Tree_MET_DP-1687-038_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Plate (dishware)"
},
"tannbørste": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Toothbrush_20050716_004.jpg/330px-Toothbrush_20050716_004.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Toothbrush"
},
"tannlege": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/US_Navy_030124-N-1328C-510_Navy_dentist_treats_patients_aboard_ship.jpg/330px-US_Navy_030124-N-1328C-510_Navy_dentist_treats_patients_aboard_ship.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Dentist"
},
"tastatur": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Typing_example.ogv/330px-Typing_example.ogv.jpg",
"t": "Computer keyboard"
},
"tau": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Cordage_en_chanvre.jpg/330px-Cordage_en_chanvre.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Rope"
},
"teip": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Adhesive_tapes_clear.JPG/330px-Adhesive_tapes_clear.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Adhesive tape"
},
"telefon": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Wikipedia_homepage_on_a_large_Android_phone%2C_2015-04-16.jpg/330px-Wikipedia_homepage_on_a_large_Android_phone%2C_2015-04-16.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Smartphone"
},
"teleskop": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/100inchHooker.jpg/330px-100inchHooker.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Telescope"
},
"teppe": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Cutecathaha.jpg/330px-Cutecathaha.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Blanket"
},
"termos": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Thermos.JPG/330px-Thermos.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Vacuum flask"
},
"terning": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/6sided_dice_%28cropped%29.jpg/330px-6sided_dice_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Dice"
},
"ting": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Germaanse_volksvergadering_%28cropped%29.jpg/330px-Germaanse_volksvergadering_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Thing (assembly)"
},
"toalett": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Toilet_photo.jpg/330px-Toilet_photo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Toilet"
},
"tog": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/%D0%9F%D0%BE%D0%B5%D0%B7%D0%B4_%D0%BD%D0%B0_%D1%84%D0%BE%D0%BD%D0%B5_%D0%B3%D0%BE%D1%80%D1%8B_%D0%A8%D0%B0%D1%82%D1%80%D0%B8%D1%89%D0%B5._%D0%92%D0%BE%D1%80%D0%BE%D0%BD%D0%B5%D0%B6%D1%81%D0%BA%D0%B0%D1%8F_%D0%BE%D0%B1%D0%BB%D0%B0%D1%81%D1%82%D1%8C.jpg/330px-%D0%9F%D0%BE%D0%B5%D0%B7%D0%B4_%D0%BD%D0%B0_%D1%84%D0%BE%D0%BD%D0%B5_%D0%B3%D0%BE%D1%80%D1%8B_%D0%A8%D0%B0%D1%82%D1%80%D0%B8%D1%89%D0%B5._%D0%92%D0%BE%D1%80%D0%BE%D0%BD%D0%B5%D0%B6%D1%81%D0%BA%D0%B0%D1%8F_%D0%BE%D0%B1%D0%BB%D0%B0%D1%81%D1%82%D1%8C.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Train"
},
"togstasjon": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Gare_Du_Nord_Interior%2C_Paris%2C_France_-_Diliff_%28cropped%29.jpg/330px-Gare_Du_Nord_Interior%2C_Paris%2C_France_-_Diliff_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Train station"
},
"tomat": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Tomato_je.jpg/330px-Tomato_je.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Tomato"
},
"tommel": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Liam_Thumb.jpg/330px-Liam_Thumb.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Thumb"
},
"traktor": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Ford_8N.jpg/330px-Ford_8N.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Tractor"
},
"trampoline": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Hometrampoline.jpg/330px-Hometrampoline.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Trampoline"
},
"trapp": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/At_Victoria_and_Albert_Museum_2025_018.jpg/330px-At_Victoria_and_Albert_Museum_2025_018.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Stairs"
},
"trillebår": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/2008-07-15_Construction_wheelbarrow_at_Duke.jpg/330px-2008-07-15_Construction_wheelbarrow_at_Duke.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Wheelbarrow"
},
"troll": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/John_Bauer_1915.jpg/330px-John_Bauer_1915.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Troll"
},
"tunge": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/%D8%B2%D8%A8%D8%A7%D9%86_tongue.jpg/330px-%D8%B2%D8%A8%D8%A7%D9%86_tongue.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Tongue"
},
"tur": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Hiking_to_the_Ice_Lakes._San_Juan_National_Forest%2C_Colorado.jpg/330px-Hiking_to_the_Ice_Lakes._San_Juan_National_Forest%2C_Colorado.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Hiking"
},
"tursko": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Wanderlust.jpg/330px-Wanderlust.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Hiking boot"
},
"tvillinger": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Mauch_Twins.jpg/330px-Mauch_Twins.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Twin"
},
"tå": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Toes.png/330px-Toes.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Toe"
},
"tåke": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/A_foggy_winter_morning.jpg/330px-A_foggy_winter_morning.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Fog"
},
"tøfler": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Slippers.jpg/330px-Slippers.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Slipper"
},
"ugle": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Bubo_bubo_sibiricus_-_01.JPG/330px-Bubo_bubo_sibiricus_-_01.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Owl"
},
"ullgenser": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Selburose-sweater.jpg/330px-Selburose-sweater.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Sweater"
},
"ulv": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Eurasian_wolf_2.jpg/330px-Eurasian_wolf_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Wolf"
},
"vaffel": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Waffles_with_Strawberries.jpg/330px-Waffles_with_Strawberries.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Waffle"
},
"vanilje": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Vanilla_planifolia_%286998639597%29.jpg/330px-Vanilla_planifolia_%286998639597%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Vanilla"
},
"vannflaske": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Multi-use_water_bottle.JPG/330px-Multi-use_water_bottle.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Water bottle"
},
"vannkanne": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/MetalwateringcansDec08.jpg/330px-MetalwateringcansDec08.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Watering can"
},
"vannmelon": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Taiwan_2009_Tainan_City_Organic_Farm_Watermelon_FRD_7962.jpg/330px-Taiwan_2009_Tainan_City_Organic_Farm_Watermelon_FRD_7962.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Watermelon"
},
"vask": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Luxury_sink.jpg/330px-Luxury_sink.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Sink"
},
"vaskemaskin": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/LG_%EB%93%9C%EB%9F%BC%EC%84%B8%ED%83%81%EA%B8%B0%EC%99%80_%EC%8B%9D%EA%B8%B0%EC%84%B8%EC%B2%99%EA%B8%B0%2C_%EC%98%81%EA%B5%AD%EC%84%9C_%EB%AC%BC%EC%82%AC%EC%9A%A9_%ED%9A%A8%EC%9C%A8_%EC%B5%9C%EC%9A%B0%EC%88%98_%EC%A0%9C%ED%92%88_%EC%88%98%EC%83%81.jpg/330px-LG_%EB%93%9C%EB%9F%BC%EC%84%B8%ED%83%81%EA%B8%B0%EC%99%80_%EC%8B%9D%EA%B8%B0%EC%84%B8%EC%B2%99%EA%B8%B0%2C_%EC%98%81%EA%B5%AD%EC%84%9C_%EB%AC%BC%EC%82%AC%EC%9A%A9_%ED%9A%A8%EC%9C%A8_%EC%B5%9C%EC%9A%B0%EC%88%98_%EC%A0%9C%ED%92%88_%EC%88%98%EC%83%81.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Washing machine"
},
"vater": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/DetalleNivelDeBurbuja.jpg/330px-DetalleNivelDeBurbuja.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Spirit level"
},
"vegg": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Noel_2005_P%C3%A9kin_031_muraille_de_chine_Mutianyu.jpg/330px-Noel_2005_P%C3%A9kin_031_muraille_de_chine_Mutianyu.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Wall"
},
"verktøy": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/MaryRose-carpentry_tools1.jpg/330px-MaryRose-carpentry_tools1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Tool"
},
"verktøykasse": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/%22site_toolbox_Armorgard_TuffBank_London_construction_site_20_November_2019.jpg%22.jpg/330px-%22site_toolbox_Armorgard_TuffBank_London_construction_site_20_November_2019.jpg%22.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Toolbox"
},
"veske": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Mi%27kmaq_porcupine_quill_purse_%2840412695490%29.jpg/330px-Mi%27kmaq_porcupine_quill_purse_%2840412695490%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Handbag"
},
"vinter": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Winter_forest_silver.jpg/330px-Winter_forest_silver.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Winter"
},
"vispe": {
"u": "https://upload.wikimedia.org/wikipedia/commons/8/85/Schneebesen1.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
"t": "Whisk"
},
"votter": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Southern_Sami_Mittens_Norway.JPG/330px-Southern_Sami_Mittens_Norway.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Mitten"
},
"yoghurt": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Joghurt.jpg/330px-Joghurt.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Yogurt"
},
"øks": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Felling_axe.jpg/330px-Felling_axe.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Axe"
},
"øre": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Human_right_ear_%28cropped%29.jpg/330px-Human_right_ear_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Ear"
},
"ørn": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Eagles_together.jpg/330px-Eagles_together.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Eagle"
},
"øy": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Oahu.jpg/330px-Oahu.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Island"
},
"øye": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Human_eye_with_blood_vessels.jpg/330px-Human_eye_with_blood_vessels.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Human eye"
},
"øyebryn": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Jeremy_Cadot%27s_eyebrow.jpg/330px-Jeremy_Cadot%27s_eyebrow.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Eyebrow"
},
"himmel": {
"u": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/GoldenMedows.jpg/330px-GoldenMedows.jpg",
"t": "Cumulus cloud"
},
"julebukk": {
"u": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Yule_Goat_on_the_christmas_tree_2.JPG/330px-Yule_Goat_on_the_christmas_tree_2.JPG",
"t": "Yule goat"
},
"vann": {
"u": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Clean_water_for_a_village_in_West_Lombok_%2810686572086%29.jpg/330px-Clean_water_for_a_village_in_West_Lombok_%2810686572086%29.jpg",
"t": "Drinking water"
},
"fisk": {
"u": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Atlantic_Cod%2C_Atlantischer_Kabeljau_%28Gadus_morhua%29.jpg/330px-Atlantic_Cod%2C_Atlantischer_Kabeljau_%28Gadus_morhua%29.jpg",
"t": "Atlantic cod"
},
"ovn": {
"u": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Tabletop_convection_oven.jpg/330px-Tabletop_convection_oven.jpg",
"t": "Convection oven"
},
"bake": {
"u": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Freshly_baked_bread_loaves.jpg/330px-Freshly_baked_bread_loaves.jpg",
"t": "Baking"
},
"røre": {
"u": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Schneebesen1.JPG/330px-Schneebesen1.JPG",
"t": "Whisk"
},
"eplekake": {
"u": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Apple_juicy_cake_%282%29.jpg/330px-Apple_juicy_cake_%282%29.jpg",
"t": "Apple cake"
},
"sjåfør": {
"u": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/TAXI.jpg/330px-TAXI.jpg",
"t": "Taxi"
},
"skog": {
"u": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Jack_London_Lake_by_bartosh.jpg/330px-Jack_London_Lake_by_bartosh.jpg",
"t": "Taiga"
},
"apotek": {
"u": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Pharmacie%2C_Paris_2010.jpg/330px-Pharmacie%2C_Paris_2010.jpg",
"t": "Pharmacy (shop)"
},
"julemiddag": {
"u": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Christmas_Dinner_Setting.jpg/330px-Christmas_Dinner_Setting.jpg",
"t": "Christmas dinner"
},
"server": {
"u": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Datove_centrum_TCP.jpg/330px-Datove_centrum_TCP.jpg",
"t": "Server room"
},
"strøm": {
"u": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Anchor_tower_of_overhead_power_line.jpg/330px-Anchor_tower_of_overhead_power_line.jpg",
"t": "Transmission tower"
},
"radio": {
"u": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Icom_IC-R7000_radio_receiver.jpg/330px-Icom_IC-R7000_radio_receiver.jpg",
"t": "Radio receiver"
},
"vår": {
"u": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Arboretum_Robert_Lenoir_-_Jardin_des_m%C3%A9llif%C3%A8res.jpg/330px-Arboretum_Robert_Lenoir_-_Jardin_des_m%C3%A9llif%C3%A8res.jpg",
"t": "Spring (season)"
},
"sommer": {
"u": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Field_Hamois_Belgium_Luc_Viatour.jpg/330px-Field_Hamois_Belgium_Luc_Viatour.jpg",
"t": "Summer"
},
"høst": {
"u": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/D%C3%BClmen%2C_Wildpark_--_2014_--_3808_color_balanced.jpg/330px-D%C3%BClmen%2C_Wildpark_--_2014_--_3808_color_balanced.jpg",
"t": "Autumn"
},
"lue": {
"u": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Entrelac-hat.jpg/330px-Entrelac-hat.jpg",
"t": "Knit cap"
},
"hatt": {
"u": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/A_fedora_hat%2C_made_by_Borsalino.jpg/330px-A_fedora_hat%2C_made_by_Borsalino.jpg",
"t": "Fedora"
},
"sverd": {
"u": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Viking_swords_closeup.jpg/330px-Viking_swords_closeup.jpg",
"t": "Viking sword"
},
"friluftsliv": {
"u": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/At_the_top_of_Kinder_Downfall_-_geograph.org.uk_-_2943490.jpg/330px-At_the_top_of_Kinder_Downfall_-_geograph.org.uk_-_2943490.jpg",
"t": "Freedom to roam"
},
"skiløype": {
"u": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Trip_to_Skorafjell_1.jpg/330px-Trip_to_Skorafjell_1.jpg",
"t": "Cross-country skiing"
},
"badeplass": {
"u": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Lake_Idro_Italy_2005-08-16.jpg/330px-Lake_Idro_Italy_2005-08-16.jpg",
"t": "Lake"
},
"julebord": {
"u": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Ny_nordisk_mat_%2812%29.jpg/330px-Ny_nordisk_mat_%2812%29.jpg",
"t": "Smorgasbord"
},
"barnerom": {
"u": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Baby_nursery_room.jpg/330px-Baby_nursery_room.jpg",
"t": "Nursery (room)"
},
"gang": {
"u": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Luhrs_Tower_Hallway.jpg/330px-Luhrs_Tower_Hallway.jpg",
"t": "Hallway"
},
"spill": {
"u": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Nintendo-Switch-Pro-Controller-FL.jpg/330px-Nintendo-Switch-Pro-Controller-FL.jpg",
"t": "Gamepad"
},
"sykle": {
"u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Left_side_of_Flying_Pigeon.jpg/330px-Left_side_of_Flying_Pigeon.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
"t": "Bicycle"
}
};
