const J = '#ffc83a', R = '#ff5a3c', V = '#7dff5a', B = '#7fd4ff';
const LEE = { haut: '#f2ead8', veste: '#54386e', cravate: '#d8962a', cheveux: '#8a8580', coupe: 'raie', moustache: 1, lunettes: '#2a1c16' };
const PATRON = { haut: '#ffffff', veste: '#3a4a6a', cravate: '#c8322a', cheveux: '#e4e0d8', coupe: 'raie', lunettes: '#5a3a1a', carrure: 1.12 };
const DOWNEY = { haut: '#f4eee0', veste: '#a8702a', cravate: '#2f6f8f', cheveux: '#24150f', barbe: 'bouc', yeux: '#4a2c18' };
const FEIGE = { haut: '#3a4a6a', casquette: '#2a2a3a', cheveux: '#5a4030', barbe: 'bouc' };
const GUNN = { haut: '#2f8f8a', cheveux: '#b8b4ac', coupe: 'court', yeux: '#4a78a8' };
const HEMSWORTH = { haut: '#a8382a', cheveux: '#d8b060', coupe: 'raie', barbe: 1, yeux: '#4a88c8', carrure: 1.16 };
const HOLLAND = { haut: '#3a6fc0', cheveux: '#5a3820', coupe: 'raie', yeux: '#6a4a2a' };
const JACKMAN = { haut: '#e8e0d0', cheveux: '#2a1c14', coupe: 'court', barbe: 1, yeux: '#6a7a3a', carrure: 1.14 };
const FAN = { haut: '#e8a030', cheveux: '#5a3018', coupe: 'boucle' };
const REAL = { haut: '#5a6a48', casquette: '#8a3a2a', cheveux: '#6a5040', barbe: 1 };

export const ANECDOTES = [
  { id: 'spider-man-refuse', d: 'bureauEditeur', ti: 'Spider-Man a failli ne jamais exister', te: 'il a failli effacer *Spider-Man*.', a: LEE, b: PATRON, o: 'scenario', l: [
    ['Spider-Man a failli ne *jamais* exister.', 'raconte', 'ecoute'],
    ["Quand Stan Lee le propose, son éditeur trouve l'idée *nulle*.", 'montre', 'non'],
    ['D\'après Stan Lee, il lui répond : les gens *détestent* les araignées !', 'triste', 'colere', { gros: ['BEURK !', V, 'detestent'] }],
    ['Alors il le glisse dans un magazine sur le point de *s\'arrêter*.', 'chuchote', 'hausse', { carte: ['1962', 'dernier numéro', J] }],
    ['Résultat : un énorme *carton*, et une série à son nom.', 'fete', 'choque']] },
  { id: 'costume-noir-fan', d: 'chambreAdo', ti: 'Le costume noir de Spider-Man vient d\'un fan', te: 'c\'est un *fan* qui a tout changé.', a: FAN, b: { haut: '#ffffff', veste: '#4a5a3a', cravate: '#d8962a', cheveux: '#4a3020', coupe: 'raie', carrure: 1.15 }, o: 'scenario', ob: 'billets', l: [
    ['le costume *noir* de Spider-Man, c\'est l\'idée d\'un fan.', 'raconte', 'ecoute'],
    ['Au début des années 80, Randy Schueller envoie son idée à *Marvel*.', 'montre', 'reflechit'],
    ['Le patron de la rédaction lui répond : je te l\'*achète*.', 'surpris', 'montre'],
    ['Le prix ? *220* dollars.', 'choque', 'oui', { gros: ['220 $', V, '220'] }],
    ['Et ce costume a fini par donner naissance à *Venom* !', 'fier', 'surpris']] },
  { id: 'ami-du-travail', d: 'arene', ti: 'La réplique culte de Thor vient d\'un enfant', te: 'c\'est un *enfant* qui a trouvé la réplique.', a: HEMSWORTH, b: { haut: '#ffd23a', cheveux: '#5a3820', coupe: 'boucle', taille: .74 }, arr: 1, l: [
    ['dans Thor Ragnarok, la réplique la plus drôle n\'est *pas* des scénaristes.', 'raconte', ''],
    ['Ce jour-là, un enfant malade visite le *tournage* pour réaliser son rêve.', 'parle', 'fete'],
    ['Entre deux prises, il dit à Chris Hemsworth : dis que c\'est un ami du *travail* !', 'ecoute', 'idee', { gros: ['GÉNIAL !', J, 'travail'] }],
    ['Thor le dit en voyant *Hulk*, et toute la salle éclate de rire.', 'rit', 'bravo']] },
  { id: 'ruffalo-direct', d: 'tapisRouge', ti: 'Mark Ruffalo a filmé Thor en direct sans le savoir', te: 'cet acteur a fait la *gaffe* du siècle.', a: { haut: '#3a3a4a', veste: '#2f4a5a', cravate: '#5a2a3a', cheveux: '#3a2a22', coupe: 'boucle', barbe: 1 }, b: FEIGE, o: 'telephone', arr: 3, l: [
    ['Mark Ruffalo, l\'acteur de Hulk, a diffusé un film Marvel *par accident*.', 'raconte', ''],
    ['À l\'avant-première de Thor Ragnarok, il lance un *direct* sur Instagram.', 'montre', ''],
    ['Puis il range son téléphone dans sa poche, *sans* couper !', 'tient', '', { gros: ['OUPS !', R, 'sans'] }],
    ['Des milliers de fans entendent le *début* du film, gratuitement.', 'choque', 'choque'],
    ['Il croyait être *viré*, mais Marvel a trouvé ça génial.', 'peur rit@genial', 'non bravo@genial']] },
  { id: 'jackman-loups', d: 'foretNeige', ti: 'Hugh Jackman s\'est trompé d\'animal pour Wolverine', te: 'il s\'est trompé d\'*animal*.', a: JACKMAN, b: REAL, o: 'comics', arr: 2, l: [
    ['pour jouer Wolverine, Hugh Jackman a étudié le *mauvais* animal.', 'raconte', ''],
    ['Il pense que son personnage vient du *loup*, alors il regarde des documentaires sur les loups.', 'reflechit', ''],
    ['Sur le plateau, le réalisateur ne comprend pas sa *démarche* bizarre.', 'fier', 'hausse'],
    ['Sauf qu\'un wolverine, c\'est un *glouton*, un vrai petit animal !', 'choque', 'idee', { gros: ['UN GLOUTON !', J, 'glouton'] }],
    ['Le réalisateur lui a répondu : va faire un tour au *zoo*.', 'triste', 'rit']] },
  { id: 'plateau-repas', d: 'cantine', ti: 'La scène du plateau de Spider-Man est réelle', te: 'cette scène n\'a *aucun* trucage numérique.', a: { haut: '#b8322a', cheveux: '#3a2418', coupe: 'raie', yeux: '#4a78a8' }, b: { femme: 1, haut: '#8a5ad0', cheveux: '#c8401c', coupe: 'long', yeux: '#4a8a4a' }, o: 'gateau', l: [
    ['dans Spider-Man, en 2002, Peter rattrape tout un *repas* sur un plateau.', 'raconte', 'bravo', { carte: ['2002', 'Spider-Man', J] }],
    ['Tu penses que c\'est fait par ordinateur ? *Non* !', 'hausse', 'non'],
    ['L\'acteur, Tobey Maguire, l\'a fait pour de *vrai*, avec le plateau collé à sa main.', 'montre', 'surpris'],
    ['Il a fallu seize heures, et *156* prises !', 'triste', 'choque', { gros: ['156 PRISES', R, '156'] }],
    ['Tout ça pour quelques *secondes* de film.', 'fier', 'rit']] },
  { id: 'holland-lycee', d: 'couloirCasiers', ti: 'Tom Holland a infiltré un vrai lycée', te: 'il a *infiltré* un vrai lycée.', a: HOLLAND, b: { haut: '#4a8a44', cheveux: '#1c1420', coupe: 'boucle', peau: '#9a6244' }, o: 'comics', l: [
    ['pour préparer Spider-Man, Tom Holland est retourné au *lycée*, en secret.', 'chuchote', 'ecoute'],
    ['Un lycée scientifique de New York, avec un faux accent *américain*.', 'raconte', 'reflechit'],
    ['On lui demande son nom, il panique et invente : *Ben* Perkins !', 'peur', 'designe', { gros: ['BEN PERKINS', J, 'Ben'] }],
    ['Il finit par avouer à un élève : en fait, je suis *Spider-Man*.', 'chuchote', 'surpris'],
    ['Et l\'élève ne l\'a *pas* cru une seconde.', 'hausse', 'rit']] },
  { id: 'nick-fury-visage', d: 'boutiqueComics', ti: 'Nick Fury avait déjà le visage de Samuel L. Jackson', te: 'les *comics* avaient tout prévu.', a: { haut: '#1c1826', veste: '#2a2a3a', cravate: '#8a2a2a', coupe: 'chauve', cheveux: '#1c1420', barbe: 'bouc', peau: '#7a4a30', lunettes: '#1c1826' }, b: { haut: '#d86a3a', cheveux: '#6a4a30', coupe: 'court', barbe: 1 }, o: 'comics', ob: 'crayon', l: [
    ['les comics ont choisi l\'acteur de Nick Fury *avant* le cinéma.', 'ecoute', 'raconte'],
    ['En 2002, un dessinateur donne à Nick Fury le *visage* de Samuel L. Jackson.', 'ecoute', 'ecrit', { carte: ['2002', 'The Ultimates', J] }],
    ['L\'acteur tombe dessus par hasard, dans une *boutique* de comics.', 'montre', 'ecoute'],
    ['Il se reconnaît *direct*.', 'surpris', 'peur', { gros: ["C'EST MOI ?!", R, 'direct'] }],
    ['Six ans plus tard, il joue le *vrai* Nick Fury dans Iron Man.', 'fier', 'bravo']] },
  { id: 'groot-mille-fois', d: 'serre', ti: 'Vin Diesel a dit « Je s\'appelle Groot » plus de 1000 fois', te: 'il a répété la *même* phrase plus de mille fois.', a: { haut: '#e8e4dc', coupe: 'chauve', cheveux: '#3a2a20', peau: '#d8a078', carrure: 1.2 }, b: GUNN, o: 'micro', ob: 'arbre', l: [
    ['Groot ne dit presque qu\'*une* phrase dans tout le film.', 'raconte', 'montre'],
    ['Facile à enregistrer, tu te dis ? Pas du *tout*.', 'non', 'hausse'],
    ['Son acteur, Vin Diesel, l\'a répétée plus de *mille* fois !', 'choque', 'fete', { gros: ['1000 FOIS', V, 'mille'] }],
    ['Une fois triste, une fois en colère, une fois *joyeux*.', 'triste colere@colere fete@joyeux', 'ecoute'],
    ['Et il l\'a même enregistrée en *plusieurs* langues.', 'fier', 'bravo']] },
  { id: 'je-taime-3000', d: 'chambreEnfant', ti: 'D\'où vient vraiment « Je t\'aime 3000 »', te: 'prépare les *mouchoirs*.', a: DOWNEY, b: { haut: '#ff9ac0', cheveux: '#5a3820', coupe: 'long', femme: 1, taille: .7 }, ob: 'fleur', l: [
    ['dans Endgame, la phrase « je t\'aime *trois mille* » n\'était pas dans le script de départ.', 'raconte', 'ecoute'],
    ['À la base, les scénaristes avaient écrit : je t\'aime *des tonnes*.', 'hausse', 'ecoute'],
    ['Mais les enfants de Robert Downey Junior disent *3000* à leur père.', 'parle', 'montre', { gros: ['3000', J, '3000'] }],
    ['Les réalisateurs adorent, et la phrase entre dans le *film*.', 'surpris', 'fete'],
    ['Donc c\'est une vraie phrase de *famille*.', 'fier', 'bravo']] },
  { id: 'loki-thor', d: 'salleTrone', ti: 'L\'acteur de Loki voulait jouer Thor', te: 'Loki a failli être *Thor*.', a: { haut: '#2f7a4a', cheveux: '#c8a058', coupe: 'boucle', yeux: '#4a88b8' }, b: { haut: '#f0ece0', veste: '#5a4a3a', cravate: '#3a5a8a', cheveux: '#c8a070', coupe: 'raie' }, o: 'marteau', l: [
    ['Tom Hiddleston, l\'acteur de Loki, a auditionné pour jouer... *Thor* !', 'montre', 'ecoute'],
    ['Il s\'entraîne dur, et passe l\'essai avec des cheveux blonds et le *marteau*.', 'fier', 'reflechit'],
    ['Puis le téléphone sonne : tu ne seras *pas* Thor.', 'triste', 'non', { gros: ['PERDU ?', R, 'pas'] }],
    ['Tu seras son frère, *Loki*.', 'surpris', 'idee'],
    ['Il n\'avait même *jamais* auditionné pour ce rôle.', 'fete', 'bravo']] },
  { id: 'simu-liu-tweet', d: 'portVille', ti: 'Il a demandé son rôle à Marvel sur Twitter', te: 'il a demandé son rôle sur *Twitter*.', a: { haut: '#c8322a', cheveux: '#14101a', coupe: 'raie', peau: '#eebf94', yeux: '#3a2418', carrure: 1.08 }, b: FEIGE, o: 'telephone', arr: 2, l: [
    ['Simu Liu a demandé son rôle à Marvel... avec un *tweet*.', 'tient', ''],
    ['En 2018, il écrit : alors Marvel, on se *parle*, ou quoi ?', 'montre', '', { carte: ['2018', 'un simple tweet', B] }],
    ['Sept mois plus tard, il est choisi pour jouer *Shang-Chi* !', 'fete', 'designe', { gros: ['SHANG-CHI', J, 'shang'] }],
    ['Marvel jure n\'avoir vu le tweet qu\'*après*.', 'hausse', 'non'],
    ['Et lui a simplement répondu : merci de m\'avoir *rappelé*.', 'rit', 'rit']] },
  { id: 'x-men-mutants', d: 'bibliotheque', ti: 'Les X-Men devaient s\'appeler autrement', te: 'les X-Men avaient un *autre* nom.', a: LEE, b: PATRON, o: 'comics', l: [
    ['les X-Men auraient dû s\'appeler Les *Mutants*.', 'montre', 'ecoute'],
    ['Mais l\'éditeur refuse : les lecteurs ne savent pas ce qu\'est un *mutant*.', 'triste', 'non', { gros: ['REFUSÉ !', R, 'mutant'] }],
    ['Alors Stan Lee réfléchit, et il propose *X-Men*.', 'reflechit idee@propose', 'ecoute'],
    ['Et là, l\'éditeur dit *oui*.', 'surpris', 'oui'],
    ['Stan Lee en rigolait encore : personne ne savait ce qu\'était un X-Man *non plus* !', 'rit', 'hausse']] },
  { id: 'stan-lee-demission', d: 'cuisine60', ti: 'Stan Lee allait tout arrêter avant de créer Marvel', te: 'sans cette *femme*, pas de Marvel.', a: LEE, b: { femme: 1, haut: '#c8407a', cheveux: '#d8b060', coupe: 'chignon', yeux: '#4a88b8' }, o: 'valise', l: [
    ['en 1961, Stan Lee veut *quitter* les comics.', 'triste', 'ecoute', { carte: ['1961', 'il veut partir', J] }],
    ['Vingt ans de métier, et il en a marre d\'écrire ce qu\'on lui *impose*.', 'colere', 'ecoute'],
    ['Sa femme, Joan, lui dit : écris *une* histoire comme toi tu la veux.', 'ecoute', 'idee'],
    ['Au pire, tu te fais *virer*, et tu voulais déjà partir !', 'reflechit', 'hausse'],
    ['Il crée Les Quatre Fantastiques, et tout l\'univers *Marvel* commence.', 'fete', 'bravo', { gros: ['MERCI JOAN', J, 'marvel'] }]] },
  { id: 'bob-banner', d: 'desertEssai', ti: 'Le vrai nom de Hulk vient d\'une erreur', te: 'c\'est une *erreur* devenue officielle.', a: LEE, b: FAN, o: 'crayon', ob: 'comics', l: [
    ['le vrai nom de Hulk vient d\'une *erreur* de Stan Lee.', 'raconte', 'ecoute'],
    ['Il choisit Bruce Banner, avec deux B, pour s\'en *souvenir* facilement.', 'ecrit', 'oui'],
    ['Et quelques numéros plus tard, il écrit... *Bob* Banner !', 'fier', 'choque', { gros: ['BOB ?!', V, 'bob'] }],
    ['Les lecteurs le remarquent *tout de suite*.', 'peur', 'montre'],
    ['Alors il invente une excuse : il s\'appelle *Robert* Bruce Banner.', 'idee', 'rit']] },
  { id: 'larson-chat', d: 'hangar', ti: 'Captain Marvel est allergique à son chat', te: 'pauvre *chat*.', a: { femme: 1, haut: '#3a6fc0', cheveux: '#d8b868', coupe: 'long', yeux: '#6a4a2a' }, b: { haut: '#1c1826', veste: '#2a2a3a', cravate: '#8a2a2a', coupe: 'chauve', cheveux: '#1c1420', barbe: 'bouc', peau: '#7a4a30' }, ob: 'chat', l: [
    ['Brie Larson, l\'actrice de Captain Marvel, est très *allergique* aux chats.', 'raconte', 'ecoute'],
    ['Pas de chance : dans le film, il y a Goose, un chat *partout* !', 'peur', 'montre', { gros: ['ATCHOUM !', V, 'partout'] }],
    ['Alors quand ils sont ensemble, le chat est souvent ajouté par *ordinateur*.', 'idee', 'tient'],
    ['Elle faisait des cascades dans les airs sans *trembler*.', 'fier', 'bravo'],
    ['Mais quand le chat entrait dans la pièce, elle s\'accrochait à sa *chaise*.', 'peur', 'rit']] },
  { id: 'gunn-danse', d: 'disco', ti: 'Qui danse vraiment à la place de bébé Groot ?', te: 'tu ne devineras *jamais* qui danse.', a: GUNN, b: { femme: 1, haut: '#e8a030', cheveux: '#1c1420', coupe: 'chignon', peau: '#9a6244', casque: 1 }, ob: 'arbre', l: [
    ['tu te souviens de bébé Groot qui *danse* dans son pot ?', 'raconte', 'montre'],
    ['Derrière cette danse, il y a le *réalisateur* du film, James Gunn.', 'surpris', 'designe'],
    ['Il s\'est filmé en train de danser, *tout seul* !', 'fete', 'rit', { gros: ['C\'EST LUI !', V, 'seul'] }],
    ['Parce qu\'il avait trop *honte* que quelqu\'un le regarde.', 'peur', 'non'],
    ['Et il a remis ça pour le début du *deuxième* film.', 'fete', 'bravo']] },
  { id: 'deadpool-fuite', d: 'salleServeurs', ti: 'Deadpool existe grâce à une fuite', te: 'le coupable a mis *onze ans* à avouer.', a: { haut: '#8a2a2a', cheveux: '#5a4030', coupe: 'raie', barbe: 1 }, b: { haut: '#ffffff', veste: '#3a4a6a', cravate: '#2f7a68', cheveux: '#6a6058', coupe: 'raie', lunettes: '#1c1826' }, o: 'telephone', ob: 'scenario', l: [
    ['le film Deadpool existe grâce à une *fuite* sur internet.', 'chuchote', 'ecoute'],
    ['Une vidéo de test dormait dans un tiroir, et le studio *hésitait*.', 'triste', 'reflechit'],
    ['En 2014, elle apparaît en ligne, et les fans deviennent *fous* !', 'surpris', 'choque', { carte: ['2014', 'la vidéo fuite', J] }],
    ['Le studio finit par dire *oui* au film.', 'fete', 'oui'],
    ['Et en 2025, Ryan Reynolds avoue : le coupable, c\'était *moi*.', 'fier', 'colere', { gros: ["C'ÉTAIT MOI", R, 'moi'] }]] },
  { id: 'evans-refus', d: 'plage', ti: 'Chris Evans a refusé Captain America plusieurs fois', te: 'il a dit *non*, encore et encore.', a: { haut: '#3a5a8a', cheveux: '#7a5a38', coupe: 'raie', yeux: '#4a88c8', carrure: 1.14 }, b: DOWNEY, ob: 'telephone', arr: 3, l: [
    ['Chris Evans a *refusé* Captain America.', 'non', ''],
    ['Et pas une fois : *plusieurs* fois !', 'non', '', { gros: ['NON !', R, 'plusieurs'] }],
    ['Marvel insiste, et finit par lui offrir le rôle *sans* audition.', 'reflechit', ''],
    ['Même Robert Downey Junior le contacte pour l\'*encourager*.', 'ecoute', 'appelle'],
    ['Il accepte enfin, et il dira que c\'est la *meilleure* décision de sa vie.', 'fete', 'bravo']] },
  { id: 'pratt-hopital', d: 'hopital', ti: 'Pourquoi Chris Pratt a volé son costume', te: 'il a *volé* son costume, pour la bonne cause.', a: { haut: '#a83a2a', cheveux: '#a87840', coupe: 'raie', barbe: 1, yeux: '#4a8a78', carrure: 1.12 }, b: { haut: '#7ad0e8', cheveux: '#2a1a14', coupe: 'boucle', peau: '#b07a50', taille: .72 }, o: 'valise', ob: 'comics', arr: 2, l: [
    ['Chris Pratt est reparti du tournage avec le costume de *Star-Lord*.', 'chuchote', ''],
    ['Il avait une très bonne *raison*.', 'idee', ''],
    ['Il voulait le porter pour rendre visite à des enfants *malades*.', 'parle', 'fete'],
    ['En 2014, il tient sa *promesse* dans un hôpital de Los Angeles.', 'fier', 'bravo', { gros: ['PROMESSE TENUE', J, 'promesse'] }],
    ['Il y est resté environ trois heures, à distribuer des *jouets*.', 'rit', 'montre']] },
  { id: 'autre-wolverine', d: 'gare', ti: 'Wolverine devait être joué par un autre acteur', te: 'le rôle était déjà *pris*.', a: { haut: '#5a5a6a', cheveux: '#5a3a28', coupe: 'raie', yeux: '#4a78a8' }, b: JACKMAN, o: 'scenario', ob: 'valise', arr: 3, l: [
    ['Hugh Jackman n\'était pas le *premier* Wolverine.', 'fier', ''],
    ['Le rôle était pour Dougray Scott, un acteur *écossais*.', 'montre', ''],
    ['Mais le tournage de Mission Impossible 2 prend du *retard*, et il reste bloqué.', 'triste', '', { gros: ['EN RETARD !', R, 'retard'] }],
    ['On appelle alors un acteur presque *inconnu* : Hugh Jackman.', 'ecoute', 'surpris'],
    ['Et il a porté les griffes pendant plus de *vingt* ans.', 'bravo', 'fete']] },
  { id: 'film-fantome', d: 'grenier', ti: 'Ce film Marvel est terminé mais n\'est jamais sorti', te: 'ce film existe, mais il est resté *caché*.', a: { haut: '#e8e0d0', veste: '#6a4028', cravate: '#3a5a8a', cheveux: '#e4e0d8', coupe: 'raie' }, b: { haut: '#3a8ac0', cheveux: '#c8a058', coupe: 'raie' }, o: 'clap', l: [
    ['il existe un film Marvel terminé, qui n\'est *jamais* sorti.', 'chuchote', 'surpris'],
    ['C\'est Les Quatre Fantastiques, prévu pour *1994*.', 'montre', 'ecoute', { carte: ['1994', 'jamais sorti', J] }],
    ['Un tout petit budget, environ un million, pour *garder* les droits des personnages.', 'raconte', 'reflechit'],
    ['Les acteurs, eux, n\'étaient *pas* au courant de ce problème.', 'hausse', 'choque'],
    ['Juste avant l\'avant-première, tout est *annulé*.', 'triste', 'triste', { gros: ['ANNULÉ !', R, 'annule'] }]] },
  { id: 'iron-man-script', d: 'garage', ti: 'Iron Man a été tourné sans vrai scénario', te: 'personne n\'avait le *texte*.', a: { haut: '#f0ece0', veste: '#4a4a5a', cravate: '#8a6a2a', cheveux: '#b8b0a4', coupe: 'raie', barbe: 1, carrure: 1.15 }, b: DOWNEY, o: 'scenario', l: [
    ['le premier Iron Man a commencé *sans* scénario terminé.', 'montre', 'raconte'],
    ['Les acteurs inventaient une bonne partie des *dialogues*.', 'reflechit', 'idee'],
    ['Jeff Bridges, le méchant du film, devenait *fou*.', 'colere', 'rit', { gros: ['AU SECOURS !', R, 'fou'] }],
    ['Pour se calmer, il s\'est dit : c\'est un film d\'*étudiants*.', 'idee', 'oui'],
    ['Un film d\'étudiants... à *200* millions de dollars !', 'choque', 'fete', { gros: ['200 MILLIONS', J, '200'] }]] },
  { id: 'langue-wakanda', d: 'savane', ti: 'La langue du Wakanda existe vraiment', te: 'cette langue *existe* vraiment.', a: { haut: '#2a2a3a', cheveux: '#14101a', coupe: 'court', barbe: 'bouc', peau: '#6a4028' }, b: { haut: '#f0e0b0', veste: '#8a4a2a', cravate: '#2f7a68', cheveux: '#c8c4bc', coupe: 'raie', barbe: 1, peau: '#7a4a30' }, l: [
    ['la langue du Wakanda n\'est pas *inventée*.', 'raconte', 'non'],
    ['C\'est le xhosa, une vraie langue d\'*Afrique du Sud*.', 'surpris', 'parle', { carte: ['XHOSA', 'Afrique du Sud', J] }],
    ['L\'idée vient de John Kani, qui joue le *père* de Black Panther.', 'designe', 'fier'],
    ['Leur scène était écrite en anglais, et il a dit : *essayons* dans ma langue.', 'ecoute', 'idee'],
    ['Il a appris les phrases à Chadwick Boseman, et *tout* le Wakanda l\'a gardée.', 'bravo', 'fete', { gros: ['WAKANDA !', '#c79aff', 'wakanda'] }]] },
  { id: 'jarvis-bettany', d: 'studioSon', ti: 'La voix de Jarvis n\'avait jamais vu Iron Man', te: 'il n\'avait même pas *vu* le film.', a: { haut: '#e8e0d0', cheveux: '#e0c078', coupe: 'court', yeux: '#4a88c8' }, b: REAL, o: 'micro', ob: 'clap', l: [
    ['la voix de Jarvis, dans Iron Man, n\'avait *jamais* vu les films.', 'raconte', 'surpris'],
    ['Paul Bettany a accepté pour rendre *service* au réalisateur, son ami.', 'oui', 'parle'],
    ['Il a enregistré le premier film en *deux* heures !', 'montre', 'choque', { gros: ['2 HEURES', B, 'deux'] }],
    ['En 2012, il avouait n\'avoir toujours *rien* regardé.', 'hausse', 'colere'],
    ['Et plus tard, il est devenu *Vision*, un vrai Avenger.', 'fete', 'bravo']] },
  { id: 'garfield-menteur', d: 'terrasseCafe', ti: 'Andrew Garfield a menti à tout le monde', te: 'il a menti à *tout le monde*.', a: { haut: '#6a4a8a', cheveux: '#4a3020', coupe: 'court', yeux: '#5a3a20' }, b: { femme: 1, haut: '#2f8f6a', cheveux: '#c8502a', coupe: 'long', yeux: '#4a9a6a' }, ob: 'telephone', l: [
    ['Andrew Garfield a gardé le *plus gros* secret de Spider-Man.', 'chuchote', 'ecoute'],
    ['Il revenait dans No Way Home, et il répétait : *non*, pas du tout !', 'non', 'reflechit'],
    ['Même Emma Stone, sa partenaire de film, lui *écrit* pour savoir.', 'ecoute', 'montre'],
    ['Il répond : je ne vois *pas* de quoi tu parles.', 'hausse', 'reflechit', { gros: ['QUI ? MOI ?', J, 'pas'] }],
    ['Elle a vu le film, et l\'a traité d\'*abruti* !', 'rit', 'colere']] },
  { id: 'miles-pyjama', d: 'laverie', ti: 'Un pyjama a inspiré Miles Morales', te: 'tout est parti d\'un *pyjama*.', a: { haut: '#d8a030', cheveux: '#14101a', coupe: 'boucle', moustache: 1, peau: '#7a4a30' }, b: { haut: '#3a3a4a', coupe: 'chauve', cheveux: '#3a2a20', barbe: 'bouc', lunettes: '#1c1826' }, ob: 'crayon', l: [
    ['Miles Morales doit beaucoup à... un *pyjama*.', 'surpris', 'raconte'],
    ['En 2010, Donald Glover porte un pyjama Spider-Man dans une *série*.', 'fier', 'ecoute', { carte: ['2010', 'série Community', J] }],
    ['Le scénariste de Spider-Man le voit, et il se dit : *ça*, je veux le lire !', 'ecoute', 'idee', { gros: ['MAIS OUI !', J, 'lire'] }],
    ['L\'idée d\'un nouveau héros mûrissait déjà, et là, il *fonce*.', 'surpris', 'ecrit'],
    ['Un an plus tard, *Miles* arrive dans les comics.', 'fete', 'bravo']] },
  { id: 'cameos-stan-lee', d: 'loge', ti: 'Le secret des apparitions de Stan Lee', te: 'le secret des apparitions de *Stan Lee*.', a: { ...LEE, cheveux: '#e4e0d8' }, b: { ...REAL, casque: 1, casquette: undefined, coupe: 'court' }, ob: 'clap', l: [
    ['tu sais comment Stan Lee faisait pour être dans *tous* les films ?', 'raconte', 'ecoute'],
    ['Il trichait un peu : il tournait *plusieurs* apparitions à la suite.', 'chuchote', 'surpris'],
    ['Une fois, il en a enregistré *quatre* en une seule journée !', 'fier', 'montre', { gros: ['4 EN 1 JOUR', J, 'quatre'] }],
    ['Quatre petites scènes, pour des projets *différents*.', 'idee', 'oui'],
    ['Comme ça, à plus de quatre-vingt-dix ans, il voyageait *moins*.', 'rit', 'bravo']] },
  { id: 'sony-refus', d: 'coffreFort', ti: 'Sony a refusé tous les héros Marvel', te: 'c\'est la pire *affaire* du cinéma.', a: { haut: '#ffffff', veste: '#4a5a3a', cravate: '#d8962a', cheveux: '#3a2a20', coupe: 'raie' }, b: { ...PATRON, cheveux: '#5a4a3a' }, o: 'comics', ob: 'billets', l: [
    ['Sony aurait pu avoir presque *tous* les héros Marvel.', 'raconte', 'ecoute'],
    ['En 1998, Marvel sort de la faillite et a besoin d\'*argent*.', 'triste', 'montre', { carte: ['1998', 'Marvel sans argent', J] }],
    ['Iron Man, Thor, Black Panther : le tout pour *25* millions de dollars !', 'montre', 'reflechit', { gros: ['25 MILLIONS', V, '25'] }],
    ['Sony répond : non merci, on veut *seulement* Spider-Man.', 'choque', 'non'],
    ['Depuis, ces héros ont rapporté des *milliards*.', 'rit', 'choque']] },
  { id: 'iron-man-gris', d: 'peinture', ti: 'Iron Man n\'était pas rouge et or au début', te: 'Iron Man n\'était pas *rouge*.', a: { haut: '#8a8a98', tablier: '#5a321c', cheveux: '#24150f', moustache: 1, coupe: 'raie', gants: '#6a4020' }, b: { femme: 1, haut: '#e8a030', cheveux: '#e0c078', coupe: 'long', yeux: '#4a88b8' }, o: 'marteau', l: [
    ['la première armure d\'Iron Man n\'était ni rouge, ni *or*.', 'montre', 'ecoute'],
    ['En 1963, elle est toute *grise* !', 'fier', 'reflechit', { gros: ['GRISE', '#d8d8e0', 'grise'] }],
    ['Dès le numéro suivant, elle devient *dorée*.', 'surpris', 'bravo', { carte: ['1963', 'grise, puis dorée', J] }],
    ['Dans l\'histoire, c\'est sa petite amie qui lui *conseille* cette couleur.', 'ecoute', 'idee'],
    ['En vrai, le gris posait des soucis à l\'*imprimerie*, comme pour Hulk.', 'chuchote', 'surpris']] },
  { id: 'peter-iron-man-2', genre: 'theorie', origine: 'fans', d: 'expoNocturne', ti: 'Spider-Man était déjà caché dans Iron Man 2', te: 'on a déjà vu Spider-Man *enfant*.', src: ['https://www.hollywoodreporter.com/movies/movie-news/spider-man-homecoming-how-did-peter-parker-end-up-iron-man-2-1017205/', 'https://www.slashfilm.com/551756/spider-man-in-iron-man-2'],
    a: HOLLAND, b: { haut: '#e8402e', cheveux: '#5a3820', coupe: 'raie', taille: .72 }, ob: 'masque', arr: 1, l: [
    ['et si Spider-Man était *déjà* là, caché dans Iron Man 2 ?', 'raconte', ''],
    ['Un petit garçon masqué tient tête à un robot, et Iron Man le *sauve*.', 'montre', 'fier'],
    ['Les fans ont fait le calcul : son âge et le quartier *collent*.', 'reflechit', 'oui', { carte: ['Le Queens', 'le quartier de Peter', J] }],
    ['Et en 2017, Tom Holland a *confirmé* : c\'était bien Peter Parker !', 'surpris', 'fete', { gros: ['CONFIRMÉ !', V, 'confirme'] }]] },
  { id: 'marteau-semblant', genre: 'theorie', origine: 'fans', d: 'salonPanorama', ti: 'Captain America a fait semblant avec le marteau de Thor', te: 'Captain America a *menti* à Thor.', src: ['https://www.gamesradar.com/captain-america-could-lift-mjolnir-before-avengers-endgame-according-to-the-russos', 'https://cinemablend.com/news/2471940/kevin-feige-has-settled-a-captain-america-avengers-endgame-debate'],
    a: { haut: '#3a5a9a', cheveux: '#c89a50', coupe: 'raie', yeux: '#4a88c8', carrure: 1.15 }, b: { ...HEMSWORTH, haut: '#7a2a3a' }, l: [
    ['Captain America a fait *semblant* de ne pas pouvoir lever le marteau.', 'raconte', 'ecoute'],
    ['À la fête des Avengers, il tire, et le marteau bouge d\'un *cheveu*.', 'montre', 'choque', { gros: ['IL BOUGE !', R, 'cheveu'] }],
    ['Regarde Thor : d\'un coup, il ne *sourit* plus.', 'designe', 'peur'],
    ['La théorie : il se serait arrêté pour ne pas *vexer* son ami.', 'chuchote', 'triste'],
    ['Plus tard, les réalisateurs d\'Endgame ont dit y croire *aussi*.', 'fier', 'bravo']] },
  { id: 'peuple-groot', genre: 'theorie', origine: 'maison', d: 'classeSpatiale', ti: 'Il existait des milliers de Groot', te: 'Groot n\'était peut-être pas *seul*.', src: ['https://www.cbr.com/avengers-infinity-war-thor-speaks-groot-real-reason/', 'https://comicbook.com/marvel/news/avengers-infinity-war-thor-groot-james-gunn-reveals-actually-understands/'],
    a: { femme: 1, haut: '#e8a030', veste: '#3a7a6a', cheveux: '#5a2a1a', coupe: 'chignon', lunettes: '#2a1c16' }, b: { haut: '#6a4ac8', cheveux: '#2a1c14', coupe: 'boucle', peau: '#a8683f', taille: .74 }, ob: 'arbre', l: [
    ['et si le peuple de Groot était *célèbre* dans toute la galaxie ?', 'raconte', 'ecoute'],
    ['L\'indice ? Thor comprend Groot, et dit l\'avoir appris à l\'*école*.', 'idee', 'oui', { carte: ['Option Groot', 'au programme sur Asgard', J] }],
    ['Or, on n\'enseigne pas une langue que *personne* ne parle !', 'non', 'reflechit'],
    ['Il y avait peut-être des *milliers* de Groot, partout.', 'surpris', 'choque', { gros: ['DES MILLIERS', V, 'milliers'] }],
    ['C\'est notre théorie maison. Ou alors, Thor *blaguait* !', 'rit', 'hausse']] },
  { id: 'morgan-casque', genre: 'theorie', origine: 'maison', d: 'tenteLac', ti: 'La fille de Tony Stark sera une héroïne', te: 'la relève joue peut-être encore à *cache-cache*.', src: ['https://comicbook.com/marvel/2019/11/24/avengers-endgame-pepper-potts-rescue-armor-almost-looked-very-different/', 'https://www.cheatsheet.com/entertainment/avengers-endgame-conspiracy-theory-is-the-mcus-morgan-stark-a-robot.html'],
    a: { femme: 1, haut: '#d84a7a', cheveux: '#4a2a1a', coupe: 'long', taille: .74 }, b: { haut: '#4a7a9a', veste: '#8a5a30', cheveux: '#2a1c14', coupe: 'court', barbe: 'bouc' }, l: [
    ['et si la fille de Tony Stark devenait une grande *héroïne* ?', 'reflechit', 'ecoute'],
    ['L\'indice ? Dans Endgame, elle sort de sa tente avec le *casque* de sa maman.', 'montre', 'surpris'],
    ['Et elle n\'a pas peur du tout : pour elle, c\'est un super *jouet*.', 'rit', 'hausse'],
    ['Avec des parents pareils, elle va sûrement apprendre à *bricoler*.', 'idee', 'oui', { gros: ['LA RELÈVE', V, 'bricoler'] }],
    ['C\'est notre théorie maison : un jour, ce casque sera à *elle*.', 'fier', 'bravo']] },
  { id: 'bouclier-autre', genre: 'theorie', origine: 'fans', d: 'forge', ti: 'Le nouveau bouclier vient d\'un autre monde', te: 'ce bouclier cache un drôle de *voyage*.', src: ['https://www.inverse.com/entertainment/avengers-endgame-theory-captain-america-broken-shield', 'https://screencrush.com/where-did-the-new-captain-america-shield-come-from/'],
    a: { femme: 1, haut: '#e8602e', cheveux: '#1c1420', coupe: 'chignon', peau: '#8a5a3a' }, b: { haut: '#4a5a8a', cheveux: '#c8c0b8', coupe: 'raie', moustache: 1, carrure: 1.14 }, l: [
    ['le bouclier offert à la fin d\'Endgame viendrait d\'un autre *monde*.', 'chuchote', 'ecoute'],
    ['Pendant la grande bataille, Thanos *casse* le bouclier de Captain America.', 'raconte', 'choque', { gros: ['CRAC !', R, 'casse'] }],
    ['Pourtant, le vieux Steve revient avec un bouclier tout *neuf*.', 'montre', 'surpris'],
    ['La théorie des fans : il l\'a rapporté d\'une autre ligne du *temps*.', 'idee', 'reflechit'],
    ['Le film ne l\'explique pas. Alors, qui a *prêté* son bouclier ?', 'hausse', 'rit']] },
  { id: 'harley-atelier', genre: 'theorie', origine: 'fans', d: 'cabaneArbre', ti: 'Le garçon d\'Iron Man 3 prépare la suite', te: 'le prochain génie est peut-être un *bricoleur*.', src: ['https://www.complex.com/pop-culture/2019/04/fans-convinced-tiny-endgame-cameo-hint-future-one-avenger', 'https://www.inverse.com/article/55314-avengers-endgame-harley-keener-ty-simpkins-cameo-iron-man-tony-stark-spoilers'],
    a: { haut: '#4ab05a', cheveux: '#c89040', coupe: 'boucle', taille: .74 }, b: { femme: 1, haut: '#ffc83a', veste: '#6a3a5a', cheveux: '#a84a2a', coupe: 'long', lunettes: '#2a1c16' }, l: [
    ['la théorie : le prochain grand inventeur serait un garçon d\'Iron Man *3*.', 'fier', 'ecoute'],
    ['Il s\'appelle Harley, et il aide Tony dans son petit *atelier*.', 'raconte', 'reflechit', { carte: ['Harley', 'petit génie', J] }],
    ['Des années plus tard, on le revoit à la fin d\'*Endgame*.', 'montre', 'surpris'],
    ['Il a bien grandi. Pourquoi Marvel le ferait-il *revenir* ?', 'reflechit', 'hausse'],
    ['Les fans pensent qu\'il prépare sa propre *armure*. Affaire à suivre !', 'idee', 'bravo', { gros: ['IRON LAD ?', J, 'armure'] }]] },
  { id: 'ned-promesse', genre: 'theorie', origine: 'fans', d: 'toitCiternes', ti: 'Ned pourrait devenir un méchant malgré lui', te: 'une petite promesse pourrait très mal *tourner*.', src: ['https://screenrant.com/spiderman-no-way-home-ned-hobgoblin-become-cant-why/', 'https://thedirect.com/article/spider-man-no-way-home-hobgoblin-ned-mcu'],
    a: { haut: '#c8402e', veste: '#3a5a4a', cheveux: '#1c1420', coupe: 'court', peau: '#c89068', carrure: 1.16 }, b: { femme: 1, haut: '#3ab8c8', cheveux: '#2a1c14', coupe: 'boucle', peau: '#a8683f' }, l: [
    ['et si Ned, le meilleur ami de Peter, devenait un *méchant* ?', 'chuchote', 'choque'],
    ['Dans No Way Home, il promet de ne jamais s\'attaquer à *Peter*.', 'raconte', 'ecoute'],
    ['Mais à la fin du film, il oublie complètement son *ami*.', 'triste', 'triste', { gros: ['OUBLIÉ !', R, 'oublie'] }],
    ['Et dans les comics, un certain Ned Leeds devient le *Super-Bouffon*.', 'montre', 'surpris'],
    ['La théorie des fans : une promesse oubliée ne compte *plus* !', 'peur', 'non']] },
  { id: 'anneaux-signal', genre: 'theorie', origine: 'fans', d: 'observatoire', ti: 'Les anneaux de Shang-Chi appellent quelqu\'un', te: 'quelque part, quelqu\'un a reçu un *appel*.', src: ['https://www.denofgeek.com/movies/shang-chi-and-the-legend-of-the-ten-rings-what-the-post-credits-scenes-mean-mcu-future/', 'https://www.deseret.com/2021/9/5/22652567/shang-chi-mid-credits-scene-means-marvel-future'],
    a: { haut: '#f4ead8', veste: '#2a4a6a', cheveux: '#e8e0d0', coupe: 'chauve', barbe: 1, lunettes: '#5a3a1a' }, b: { haut: '#7a3fa8', cheveux: '#1c1420', coupe: 'raie', peau: '#d8a878' }, l: [
    ['et si les dix anneaux de Shang-Chi étaient en train de *téléphoner*.', 'appelle', 'surpris'],
    ['Au milieu du générique, les héros découvrent qu\'ils envoient un *signal*.', 'raconte', 'ecoute'],
    ['Personne ne sait *qui* le reçoit, pas même les savants.', 'hausse', 'reflechit', { gros: ['ALLÔ ?', V, 'qui'] }],
    ['Certains fans pensent à des *extraterrestres* qui les auraient fabriqués.', 'montre', 'choque'],
    ['Et s\'ils arrivaient pour récupérer leurs *affaires* ?', 'peur', 'peur']] },
  { id: 'fourmi-batteuse', genre: 'theorie', origine: 'maison', d: 'pelouseGeante', ti: 'La fourmi batteuse a gardé la maison', te: 'la vraie héroïne a six *pattes*.', src: ['https://time.com/5331081/ant-mand-and-the-wasp-end-credits', 'https://www.gamespot.com/articles/ant-man-and-the-wasp-post-credits-scene-explained/1100-6460205/'],
    a: { haut: '#ffd23a', cheveux: '#c8401c', coupe: 'boucle', taille: .74 }, b: { haut: '#5a8a44', veste: '#6a4a30', cravate: '#d8962a', cheveux: '#5a3820', coupe: 'raie', moustache: 1 }, l: [
    ['une fourmi *géante* serait la gardienne la plus fidèle de Marvel.', 'raconte', 'ecoute'],
    ['Dans Ant-Man et la Guêpe, elle porte le bracelet de Scott pour qu\'il puisse *sortir*.', 'montre', 'surpris'],
    ['Après le claquement de doigts, elle joue encore de la *batterie*.', 'fete', 'choque', { gros: ['BOUM BOUM !', J, 'batterie'] }],
    ['La maison est vide, mais elle reste à son *poste*.', 'fier', 'reflechit'],
    ['C\'est notre théorie maison : elle attendait Scott en *musique* !', 'rit', 'bravo']] },
  { id: 'goose-ventre', genre: 'theorie', origine: 'maison', d: 'salonChats', ti: 'Le chat Goose cache peut-être d\'autres trésors', te: 'le meilleur coffre-fort a des *moustaches*.', src: ['https://time.com/5543752/captain-marvel-post-credit-scene', 'https://www.gamesradar.com/captain-marvel-post-credits-scenes'],
    a: { femme: 1, haut: '#2f9a8a', veste: '#8a3a4a', cheveux: '#e4e0d8', coupe: 'chignon', lunettes: '#2a1c16' }, b: { haut: '#e8702e', cheveux: '#3a2418', coupe: 'court', barbe: 1, peau: '#9a6244' }, l: [
    ['et si le chat Goose avait un vrai *trésor* dans le ventre ?', 'chuchote', 'ecoute'],
    ['Dans Captain Marvel, il avale le Tesseract, un cube très *puissant*.', 'raconte', 'choque'],
    ['Puis, à la toute fin, il le recrache sur le *bureau* de Nick Fury.', 'montre', 'rit', { gros: ['BEURK !', V, 'bureau'] }],
    ['S\'il peut garder un cube cosmique, pourquoi pas *autre* chose ?', 'idee', 'reflechit'],
    ['C\'est notre théorie maison. Personne n\'ose aller *vérifier* !', 'hausse', 'non']] },
  { id: 'wong-equipe', genre: 'theorie', origine: 'maison', d: 'courTemple', ti: 'Wong prépare en secret la prochaine équipe', te: 'le vrai chef recrute sans faire de *bruit*.', src: ['https://en.wikipedia.org/wiki/Wong_(Marvel_Cinematic_Universe)', 'https://www.looper.com/1021850/ranking-every-wong-appearance-in-the-mcu'],
    a: { haut: '#3a6fc0', cheveux: '#c8a050', coupe: 'raie', yeux: '#4a88c8' }, b: { femme: 1, haut: '#c8322a', cheveux: '#1c1420', coupe: 'long', peau: '#e8b890' }, l: [
    ['Wong serait en train de monter une nouvelle *équipe*.', 'chuchote', 'ecoute'],
    ['Dans Shang-Chi, il réunit Bruce Banner et Captain *Marvel*.', 'raconte', 'surpris'],
    ['Il a aussi un titre très important : Sorcier *Suprême*.', 'fier', 'oui', { carte: ['Wong', 'Sorcier Suprême', J] }],
    ['Il connaît tout le monde et ouvre des portails *partout*.', 'montre', 'choque'],
    ['C\'est notre théorie maison : il choisit ses futurs *héros* !', 'idee', 'bravo', { gros: ['RECRUTÉ !', J, 'héros'] }]] },
  { id: 'steve-mari', genre: 'theorie', origine: 'fans', d: 'porcheSoir', ti: 'Steve était le mari mystère de Peggy', te: 'le grand mystère était sous notre *nez*.', src: ['https://www.slashfilm.com/566367/avengers-endgame-fan-theories-markus-mcfeely/', 'https://comicbookmovie.com/avengers/avengers-endgame/avengers-endgame-writers-say-peggy-carters-captain-america-the-winter-soldier-husband-was-steve-rogers-a170148'],
    a: { femme: 1, haut: '#8a5ad0', veste: '#3a4a6a', cheveux: '#5a2a1a', coupe: 'boucle' }, b: { haut: '#f2ead8', veste: '#5a4a3a', cravate: '#2f6f8f', cheveux: '#8a8580', coupe: 'raie' }, l: [
    ['la théorie : le mari de Peggy Carter serait Steve *Rogers*.', 'chuchote', 'surpris'],
    ['L\'indice ? Dans les films, on ne voit *jamais* ce mari.', 'raconte', 'reflechit'],
    ['Et à la fin d\'Endgame, Steve retourne danser avec *Peggy*.', 'montre', 'ecoute', { gros: ['LA DANSE', J, 'danser'] }],
    ['Les scénaristes du film aiment beaucoup cette *idée*.', 'oui', 'bravo'],
    ['Les réalisateurs, eux, parlent d\'un autre *monde*. Et toi ?', 'hausse', 'non']] },
];
