import {getLanguage} from '../i18n.js';
export const bi=(fr,en)=>getLanguage()==='en'?en:fr;
const plans=[
  ['2000',['Orchard','Cottages','Mill','Meadow','Station','Depot','Pond','Bridge','Farm']],
  ['2020',['Park','Cottages','Library','Housing','Station','Clinic','Pond','Bridge','School']]
];
export function mapVisual(){
  return '<section class="panel flow"><h2>Brookfield · 2000 / 2020</h2><p>'+bi('Le nord est en haut des deux plans. Chaque case représente le même terrain aux deux dates.','North is at the top of both plans. Each cell represents the same plot in both years.')+'</p><div class="map-pair">'+plans.map(([year,cells])=>
    '<table lang="en"><caption>'+year+' · ↑ North</caption><tbody>'+[0,3,6].map(i=>'<tr>'+cells.slice(i,i+3).map(label=>'<td>'+label+'</td>').join('')+'</tr>').join('')+'</tbody></table>').join('')+'</div></section>';
}
const rows = [
  ['Which change shows a new public service?','A clinic replaced the depot.','The bridge remained in place.','The cottages stayed in the north.','Le dispensaire assure un service de santé.','The clinic adds a health service.'],
  ['Which feature stayed in the centre?','the station','the mill','the bridge','La gare occupe la case centrale aux deux dates.','The station occupies the central cell in both plans.'],
  ['Which preposition locates a building inside a district?','in the north','to the north of the district','through the north','In situe le lieu à l’intérieur de la zone.','In locates a feature within an area.'],
  ['Which overview captures the main change?','Housing and public facilities replaced several rural uses.','A bridge stood in the south.','The town became richer.','La première phrase résume plusieurs changements visibles.','The overview groups several visible changes.'],
  ['Which description uses the past passive?','The mill was replaced.','The mill has a roof.','The mill stood there.','Was + participe passé décrit ce qui est arrivé au moulin.','Was plus a past participle describes what happened to the mill.'],
  ['Which plot was converted into a park?','the orchard','the pond','the meadow','Le parc occupe l’ancien verger au nord-ouest.','The park occupies the former orchard in the northwest.'],
  ['What stood immediately east of the station in 2000?','the depot','the clinic','the pond','Pars de la gare et déplace-toi d’une case à droite sur le premier plan.','Move one cell right from the station on the first plan.'],
  ['Which sentence reports only visible information?','The farm became a school.','Pupils preferred the school.','The farm was too expensive.','Les plans montrent la fonction des bâtiments.','The plans show land use; opinions and costs are unknown.'],
  ['Which sentence describes a proposal?','A bridge is planned.','A bridge was removed.','A bridge remained.','Is planned signale un projet.','Is planned identifies a proposal.'],
  ['Which pair stayed unchanged in the south?','the pond and bridge','the farm and school','the meadow and pond','Les deux premières cases de la rangée sud restent identiques.','The first two cells in the southern row remain the same.']
];
const applyRows=[
  ['The mill was replaced ___ a library.','by','Le passif de replace introduit le remplaçant avec by.','By introduces the replacement after was replaced.'],
  ['The depot was converted ___ a clinic.','into','Convert into indique une nouvelle fonction.','Convert into signals a change of use.'],
  ['The station ___ unchanged. Use remain in the past.','remained','Les deux dates sont passées.','Both dates are in the past.'],
  ['The pond lay ___ the southwest corner.','in','Un élément dans une zone se situe in that zone.','A feature within a corner is in that corner.'],
  ['The park was north ___ the housing.','of','North of relie deux lieux.','North of relates two locations.'],
  ['The two ___ compare Brookfield in 2000 and 2020.','maps/plans','Après two, emploie un nom pluriel.','Two requires a plural noun.'],
  ['Rewrite using the passive: Builders built a school. A school was ___.','built','Le participe passé de build est built.','The past participle of build is built.'],
  ['The clinic stood ___ the east of the station.','to','To the east of prend un lieu de référence.','To the east of introduces a reference point.'],
  ['The western meadow gave way ___ housing.','to','Give way to signifie céder la place à.','Give way to introduces the new feature.'],
  ['The cottages ___ retained. Use the past passive auxiliary.','were','Cottages est pluriel.','Cottages takes the plural auxiliary.']
];
const contextRows=[
 ['Brookfield, 2000. Name the feature immediately north of the bridge.','station','La gare est au-dessus du pont.','The station is directly above the bridge.'],
 ['Brookfield, 2020. What replaced the mill?','library','Compare la case nord-est.','Compare the northeastern cell.'],
 ['Which feature bordered the station on its western side in 2000?','meadow','Pars de la case centrale vers la gauche.','Look left from the central cell.'],
 ['Which new land use lay south of the clinic?','school','L’école occupe le sud-est.','The school occupies the southeast.'],
 ['Correct one word: The orchard was replaced from a park.','by','Remplace from par by au passif.','Replace from with by in this passive.'],
 ['Complete the contrast: The mill disappeared, ___ the cottages remained. Use a conjunction beginning with w.','whereas/while','Whereas ou while oppose deux évolutions.','Whereas or while contrasts the two outcomes.'],
 ['Write the compass point: from the central station to the library.','northeast/north-east/north east','La bibliothèque est en haut à droite.','The library is above and to the right.'],
 ['Complete the overview: The village became more residential as the meadow gave way to ___.','housing','Le logement est le nouveau terrain résidentiel.','Housing is the new residential use.'],
 ['Correct the verb: The pond remain unchanged between 2000 and 2020.','remained','L’intervalle se termine dans le passé.','The interval ended in the past.'],
 ['Both maps show cottages. Complete the comparison: The cottages were in the ___ location in both years.','same','Une position identique se décrit par the same location.','An identical position is the same location.']
];
const examples=[
 ['Overall, the village gained housing and public facilities.','Le village a gagné des logements et des services publics.','Regroupe les changements majeurs.','Group the main changes.'],
 ['The clinic lies to the east of the station.','Le dispensaire se situe à l’est de la gare.','To the east of compare deux lieux.','To the east of compares two locations.'],
 ['The mill was replaced by a library.','Une bibliothèque a remplacé le moulin.','L’ancien bâtiment est le sujet du passif.','The former building is the passive subject.'],
 ['The bridge remained unchanged.','Le pont est resté identique.','Mentionne un point de continuité.','Identify a feature that stayed the same.'],
 ['Housing was built where the meadow had been.','Des logements ont été construits à la place de la prairie.','Had been situe la prairie avant les travaux.','Had been places the meadow before construction.']
];
const item=(prompt,answer,fr,en,choices)=>[prompt,answer.replaceAll('/','|'),fr,choices,null,null,{reason:en}];
export const mapLesson={
 id:'map-descriptions',module:'communication',level:'B2',title:'Décrire deux cartes en IELTS Writing Task 1',
 objective:'Comparer deux plans, rédiger une vue d’ensemble et situer les transformations avec précision.',
 explanation:'Lis les dates et la légende. Repère ce qui a été ajouté, remplacé et conservé. Introduis les plans en une phrase, résume la transformation dominante, puis développe deux paragraphes par zone. Compare les mêmes endroits aux deux dates.',
 formulas:['[s:The old mill] + [a:was] + [v:replaced] + [c:by a library].'],
 important:['Situe un lieu dans une zone avec in the north, ou par rapport à un repère avec north of the station.','Pour deux années révolues, décris les transformations au passé. Pour un projet indiqué sur le plan, utilise is planned ou will be built.','Appuie chaque comparaison sur les plans. Réserve environ 20 minutes à un texte d’au moins 150 mots.'],
 exception:'Un plan intérieur peut ne pas avoir de flèche du nord. Utilise alors near the entrance ou on the left of the plan.',
 hint:'Pose ton doigt sur une case en 2000, puis retrouve exactement cette case en 2020.',
 error:['The depot was replaced a clinic.','The depot was replaced by a clinic.','Au passif, by introduit le nouvel élément.'],
 examples:examples.map(r=>r.slice(0,3)),source:['dreem-maps','ielts-map-guide'],
 exercises:[rows.map(([p,a,b,c,fr,en])=>item(p,a,fr,en,[a,b,c])), ...[applyRows,contextRows].map(group=>group.map(r=>item(...r)))],
 english:{title:'Describing two maps in IELTS Writing Task 1',objective:'Compare two plans, write an overview and locate changes precisely.',
 explanation:'Read the dates and key. Identify additions, replacements and unchanged features. Introduce the maps, summarise the main transformation and develop two detail paragraphs by area. Compare the same locations across both dates.',
 important:['Use in the north for an area and north of the station for a position relative to a landmark.','Use past forms for two finished years. Use is planned or will be built for proposed changes.','Support comparisons with visible details. Allow about 20 minutes for at least 150 words.'],
 exception:'An indoor plan may have no compass. Use near the entrance or on the left of the plan.',
 hint:'Find a cell on the first plan and check exactly the same cell on the second.',
 error:['','','In the passive, by introduces the replacement.'],examples:examples.map(r=>[r[0],r[3]])}
};
