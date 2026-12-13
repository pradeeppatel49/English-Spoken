import { useMemo, useState } from 'react';
import { Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';
import {
  AppBar, Toolbar, Typography, IconButton, Box, Drawer, List, ListItemButton,
  ListItemIcon, ListItemText, Divider, CssBaseline, ThemeProvider, createTheme,
  useMediaQuery, Card, CardContent, CardActionArea, Button, Grid, Chip,
  TextField, InputAdornment, Dialog, DialogTitle, DialogContent, Table,
  TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Switch,
  FormControlLabel, Tooltip, Snackbar, Alert, Collapse
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import HomeIcon from '@mui/icons-material/Home';
import CategoryIcon from '@mui/icons-material/Category';
import QuizIcon from '@mui/icons-material/Quiz';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import SearchIcon from '@mui/icons-material/Search';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import { tenses, examplesByTense } from './data/tenseData';
import StructurePage from './pages/StructurePage';
import VerbsPage from './pages/VerbsPage';
import VocabularyPage from './pages/VocabularyPage';
import './App.css';

const drawerWidth = 260;

function readJson(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}

function saveJson(key, value) { localStorage.setItem(key, JSON.stringify(value)); }

function App() {
  const [mode, setMode] = useState(localStorage.getItem('theme') || 'light');
  const [drawer, setDrawer] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [snackbar, setSnackbar] = useState('');
  const isMobile = useMediaQuery('(max-width:900px)');
  const navigate = useNavigate();

  const theme = useMemo(() => createTheme({
    palette: {
      mode,
      primary: { main: '#2563eb' },
      secondary: { main: '#7c3aed' },
      background: mode === 'light' ? { default:'#f7f9fc', paper:'#ffffff' } : { default:'#111827', paper:'#1f2937' }
    },
    typography: { fontFamily: 'Inter, Segoe UI, Arial, sans-serif', h1:{fontWeight:800}, h2:{fontWeight:800}, h3:{fontWeight:800} },
    shape:{borderRadius:14}
  }), [mode]);

  const toggleTheme = () => { const next=mode==='light'?'dark':'light'; setMode(next); localStorage.setItem('theme',next); };

  const navItems = [
    {label:'Home',icon:<HomeIcon />,to:'/'},
    {label:'Present Tense',icon:<CategoryIcon />,to:'/present'},
    {label:'Past Tense',icon:<CategoryIcon />,to:'/past'},
    {label:'Future Tense',icon:<CategoryIcon />,to:'/future'},
    {label:'All Tenses',icon:<CategoryIcon />,to:'/all'},
    {label:'Structure',icon:<CategoryIcon />,to:'/structure'},
    {label:'Verbs',icon:<CategoryIcon />,to:'/verbs'},
    {label:'Vocabulary',icon:<CategoryIcon />,to:'/vocabulary'},
    {label:'Practice Exercises',icon:<QuizIcon />,to:'/practice'},
    {label:'Bookmarks',icon:<BookmarkIcon />,to:'/bookmarks'}
  ];

  const sidebar = (
    <Box sx={{height:'100%',p:1}}>
      <Typography sx={{p:2,fontWeight:800,color:'primary.main'}}>English Tenses Master</Typography>
      <Divider/>
      <List>
        {navItems.map(item=><ListItemButton key={item.to} component={Link} to={item.to} onClick={()=>setDrawer(false)}>
          <ListItemIcon>{item.icon}</ListItemIcon><ListItemText primary={item.label}/>
        </ListItemButton>)}
      </List>
    </Box>
  );

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    const q=query.toLowerCase();
    return tenses.filter(t =>
      [t.name,t.hindiName,t.definition,t.hindiDefinition,t.category,...t.rules.flat(),...t.structures.flat()].join(' ').toLowerCase().includes(q)
      || examplesByTense[t.slug].some(e=>e.english.toLowerCase().includes(q)||e.hindi.includes(query))
    );
  }, [query]);

  return (
    <ThemeProvider theme={theme}><CssBaseline/>
      <AppBar position="fixed" elevation={0} sx={{zIndex:(t)=>t.zIndex.drawer+1,bgcolor:'background.paper',color:'text.primary',borderBottom:'1px solid',borderColor:'divider'}}>
        <Toolbar>
          {isMobile && <IconButton onClick={()=>setDrawer(true)}><MenuIcon/></IconButton>}
          <Typography variant="h6" sx={{fontWeight:800,flexGrow:1,cursor:'pointer'}} onClick={()=>navigate('/')}>English Tenses Master</Typography>
          <IconButton onClick={()=>setSearchOpen(true)}><SearchIcon/></IconButton>
          <Tooltip title={mode==='light'?'Dark mode':'Light mode'}>
            <IconButton onClick={toggleTheme}>{mode==='light'?<DarkModeIcon/>:<LightModeIcon/>}</IconButton>
          </Tooltip>
        </Toolbar>
      </AppBar>
      <Drawer variant={isMobile?'temporary':'permanent'} open={isMobile?drawer:true} onClose={()=>setDrawer(false)}
        sx={{width:isMobile?0:drawerWidth,'& .MuiDrawer-paper':{width:drawerWidth,top:isMobile?0:64,height:isMobile?'100%':'calc(100% - 64px)',borderRight:'1px solid',borderColor:'divider'}}}>
        {sidebar}
      </Drawer>
      <Box component="main" sx={{ml:isMobile?0:`${drawerWidth}px`,mt:'64px',minHeight:'calc(100vh - 64px)'}}>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/present" element={<CategoryPage category="Present"/>}/>
          <Route path="/past" element={<CategoryPage category="Past"/>}/>
          <Route path="/future" element={<CategoryPage category="Future"/>}/>
          <Route path="/all" element={<AllTenses/>}/>
          <Route path="/structure" element={<StructurePage/>}/>
          <Route path="/structure/:structureId" element={<StructurePage/>}/>
          <Route path="/verbs" element={<VerbsPage/>}/>
          <Route path="/vocabulary" element={<VocabularyPage/>}/>
          <Route path="/tense/:slug" element={<TensePage onNotify={setSnackbar}/>}/>
          <Route path="/practice" element={<Practice/>}/>
          <Route path="/practice/:slug" element={<Practice/>}/>
          <Route path="/bookmarks" element={<Bookmarks onNotify={setSnackbar}/>}/>
          <Route path="*" element={<Home/>}/>
        </Routes>
      </Box>
      <Dialog open={searchOpen} onClose={()=>setSearchOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Search English Tenses</DialogTitle>
        <DialogContent>
          <TextField autoFocus fullWidth placeholder="Search tense, rule, verb or example..." value={query} onChange={e=>setQuery(e.target.value)}
            InputProps={{startAdornment:<InputAdornment position="start"><SearchIcon/></InputAdornment>}} sx={{mt:1}}/>
          <List>
            {searchResults.map(t=><ListItemButton key={t.slug} onClick={()=>{setSearchOpen(false);setQuery('');navigate(`/tense/${t.slug}`)}}>{t.name}</ListItemButton>)}
            {query&&searchResults.length===0&&<Typography sx={{p:2,color:'text.secondary'}}>No local matches found.</Typography>}
          </List>
        </DialogContent>
      </Dialog>
      <Snackbar open={!!snackbar} autoHideDuration={2200} onClose={()=>setSnackbar('')}><Alert severity="success">{snackbar}</Alert></Snackbar>
    </ThemeProvider>
  );
}

function Home() {
  const cards = [
    {category:'Present',color:'#2563eb',bg:'#eaf2ff'},
    {category:'Past',color:'#a21caf',bg:'#faeaff'},
    {category:'Future',color:'#059669',bg:'#e7f8ef'}
  ];
  return <Box>
    <Box sx={{px:{xs:3,md:8},py:{xs:6,md:9},background:'linear-gradient(135deg,#eef4ff 0%,#f8f5ff 100%)'}}>
      <Typography variant="overline" color="primary" sx={{fontWeight:800}}>Learn step by step</Typography>
      <Typography variant="h2" sx={{fontSize:{xs:'2.3rem',md:'4rem'},maxWidth:800}}>Master All 12 English Tenses</Typography>
      <Typography variant="h6" color="text.secondary" sx={{mt:2,maxWidth:650}}>Learn English grammar step by step with simple explanations in Hindi and English.</Typography>
      <Box sx={{mt:4,display:'flex',gap:2,flexWrap:'wrap'}}>
        <Button component={Link} to="/tense/simple-present" variant="contained" size="large">Start Learning</Button>
        <Button component={Link} to="/all" variant="outlined" size="large">Explore All Tenses</Button>
      </Box>
    </Box>
    <Box sx={{p:{xs:2,md:5}}}>
      <Grid container spacing={3}>
        {cards.map(c=>{
          const items=tenses.filter(t=>t.category===c.category);
          return <Grid key={c.category} size={{xs:12,md:4}}>
            <Card sx={{height:'100%',borderTop:`5px solid ${c.color}`}}>
              <CardContent>
                <Typography variant="h5" sx={{color:c.color,fontWeight:800}}>{c.category} Tense</Typography>
                <List dense>{items.map(t=><ListItemButton component={Link} to={`/tense/${t.slug}`} key={t.slug}><ListItemText primary={t.name}/></ListItemButton>)}</List>
              </CardContent>
            </Card>
          </Grid>;
        })}
      </Grid>
      <Box sx={{my:5}}>
        <Grid container spacing={2}>
          {[['3','Main Categories'],['12','English Tenses'],['600','Example Sentences'],['120+','Grammar Explanations']].map(x=><Grid key={x[1]} size={{xs:6,md:3}}>
            <Paper sx={{p:3,textAlign:'center'}}><Typography variant="h4" color="primary" fontWeight={800}>{x[0]}</Typography><Typography color="text.secondary">{x[1]}</Typography></Paper>
          </Grid>)}
        </Grid>
      </Box>
      <Typography variant="h4" sx={{mb:2}}>Learning Roadmap</Typography>
      <Grid container spacing={2}>
        {['Understand Simple Present','Learn Present Continuous','Learn Present Perfect','Learn Present Perfect Continuous','Continue with Past Tenses','Continue with Future Tenses','Practice All 12 Tenses'].map((s,i)=>
          <Grid key={s} size={{xs:12,sm:6,md:4}}><Card><CardContent sx={{display:'flex',gap:2}}><Chip label={i+1} color="primary"/><Typography fontWeight={700}>{s}</Typography></CardContent></Card></Grid>)}
      </Grid>
    </Box>
  </Box>;
}

function AllTenses(){ return <CategoryPage/>; }

function CategoryPage({category}) {
  const items=category?tenses.filter(t=>t.category===category):tenses;
  return <PageWrap title={category?`${category} Tenses`:'All 12 English Tenses'} subtitle="Choose a tense to begin a complete lesson">
    <Grid container spacing={3}>{items.map(t=><Grid key={t.slug} size={{xs:12,sm:6,md:4}}>
      <TenseCard tense={t}/>
    </Grid>)}</Grid>
  </PageWrap>;
}

function TenseCard({tense}) {
  const colors={Present:'#2563eb',Past:'#9333ea',Future:'#059669'};
  return <Card sx={{height:'100%',borderTop:`4px solid ${colors[tense.category]}`}}>
    <CardActionArea component={Link} to={`/tense/${tense.slug}`}>
      <CardContent sx={{minHeight:150}}>
        <Chip label={tense.category} size="small" sx={{mb:1,color:colors[tense.category]}}/>
        <Typography variant="h6" fontWeight={800}>{tense.name}</Typography>
        <Typography color="text.secondary">{tense.hindiName}</Typography>
      </CardContent>
    </CardActionArea>
  </Card>;
}

function PageWrap({title,subtitle,children}) {
  return <Box sx={{p:{xs:2,sm:3,md:5},maxWidth:1500,mx:'auto'}}><Typography variant="h3" sx={{fontSize:{xs:'2rem',md:'2.7rem'},mb:1}}>{title}</Typography>{subtitle&&<Typography color="text.secondary" sx={{mb:4}}>{subtitle}</Typography>} {children}</Box>;
}

function TensePage({onNotify}) {
  const {slug}=useParams();
  const tense=tenses.find(t=>t.slug===slug)||tenses[0];
  const examples=examplesByTense[tense.slug];
  const [hideHindi,setHideHindi]=useState(false);
  const [filter,setFilter]=useState('All');
  const [exampleQuery,setExampleQuery]=useState('');
  const [bookmarks,setBookmarks]=useState(()=>readJson('tenseBookmarks',[]));
  const [completed,setCompleted]=useState(()=>readJson('completedTenses',[]));
  const index=tenses.findIndex(t=>t.slug===tense.slug);
  const prev=tenses[index-1], next=tenses[index+1];
  const filtered=examples.filter(e=>(filter==='All'||e.type===filter)&&(`${e.english} ${e.hindi}`.toLowerCase().includes(exampleQuery.toLowerCase())));
  const bookmarkKey=`example:${tense.slug}`;
  const structures=[
    ...tense.structures.map(s=>s[0]==='WH Question'?['Question Word Interrogative',...s.slice(1)]:s),
    ['Question Word Interrogative Negative',tense.formulaWhNeg]
  ];

  const toggleBookmark=()=>{const next=bookmarks.includes(bookmarkKey)?bookmarks.filter(x=>x!==bookmarkKey):[...bookmarks,bookmarkKey];setBookmarks(next);saveJson('tenseBookmarks',next);onNotify(next.includes(bookmarkKey)?'Tense bookmarked':'Bookmark removed');};
  const toggleExample=(no)=>{const key=`example:${tense.slug}:${no}`;const next=bookmarks.includes(key)?bookmarks.filter(x=>x!==key):[...bookmarks,key];setBookmarks(next);saveJson('tenseBookmarks',next);onNotify(next.includes(key)?'Example bookmarked':'Example bookmark removed');};
  const markComplete=()=>{const next=[...new Set([...completed,tense.slug])];setCompleted(next);saveJson('completedTenses',next);onNotify('Lesson marked complete');};
  const copyText=async(text)=>{await navigator.clipboard.writeText(text);onNotify('Sentence copied');};

  return <PageWrap title={tense.name} subtitle={tense.hindiName}>
    <Box sx={{display:'flex',gap:1,flexWrap:'wrap',mb:3}}>
      {['Introduction','Structures','Rules','Helping Verbs','Time Expressions','50 Examples','Common Mistakes','Comparison'].map((s,i)=>
        <Chip key={s} label={`${i+1}. ${s}`} component="a" href={`#section-${i+1}`} clickable/>)}
    </Box>
    <Card id="section-1" sx={{mb:3,bgcolor:'primary.main',color:'white'}}>
      <CardContent sx={{p:{xs:3,md:4}}}>
        <Typography variant="h5" fontWeight={800}>{tense.name} - {tense.hindiName}</Typography>
        <Typography sx={{mt:2}}><b>Definition:</b> {tense.definition}</Typography>
        <Typography sx={{mt:1}}><b>परिभाषा:</b> {tense.hindiDefinition}</Typography>
        <Typography sx={{mt:1}}><b>Purpose:</b> {tense.purpose}</Typography>
      </CardContent>
    </Card>
    <Box sx={{display:'flex',justifyContent:'space-between',alignItems:'center',mb:2}}>
      <Button variant={completed.includes(tense.slug)?'outlined':'contained'} startIcon={<CheckCircleIcon/>} onClick={markComplete}>{completed.includes(tense.slug)?'Completed':'Mark as complete'}</Button>
      <IconButton color={bookmarks.includes(bookmarkKey)?'secondary':'default'} onClick={toggleBookmark}><BookmarkIcon/></IconButton>
    </Box>

    <Section id="section-2" title="Sentence Structures" compact>
      <Grid container spacing={1}>{structures.map(s=><Grid key={s[0]} size={{xs:12,sm:6,lg:4}}><Paper sx={{p:{xs:1.25,sm:1.5},height:'100%',minWidth:0,borderLeft:'3px solid',borderColor:'primary.main'}}>
        <Typography variant="subtitle2" fontWeight={800} sx={{mb:0.5}}>{s[0]}</Typography>
        <Typography variant="body2" sx={{overflowWrap:'anywhere'}}>{s[1]}</Typography>
        {s[2]&&<Typography variant="body2" sx={{mt:0.75,overflowWrap:'anywhere'}}>{s[2]}</Typography>}
        {!hideHindi&&s[3]&&<Typography variant="body2" color="text.secondary" sx={{overflowWrap:'anywhere'}}>{s[3]}</Typography>}
      </Paper></Grid>)}</Grid>
    </Section>

    <Section id="section-3" title="Grammar Rules">
      <Grid container spacing={2}>{tense.rules.map((r,i)=><Grid key={i} size={{xs:12,md:6}}><RuleCard rule={r}/></Grid>)}</Grid>
    </Section>

    <Section id="section-4" title="Helping Verbs and Verb Forms">
      <TableContainer component={Paper}><Table size="small"><TableHead><TableRow><TableCell>Subject</TableCell><TableCell>Helping Verb</TableCell><TableCell>Main Verb Form</TableCell><TableCell>Example</TableCell></TableRow></TableHead><TableBody>{tense.table.map((r,i)=><TableRow key={i}>{r.map((c,j)=><TableCell key={j}>{c}</TableCell>)}</TableRow>)}</TableBody></Table></TableContainer>
    </Section>

    <Section id="section-5" title="Time Expressions">
      <Grid container spacing={2}>{tense.timeExpressions.map((x,i)=><Grid key={i} size={{xs:12,sm:6,md:3}}><Paper sx={{p:2}}><Typography fontWeight={800} color="primary">{x[0]}</Typography><Typography>{x[1]}</Typography><Typography variant="body2" color="text.secondary">{x[2]}</Typography></Paper></Grid>)}</Grid>
    </Section>

    <Section id="section-6" title="50 Examples">
      <Box sx={{display:'flex',gap:2,alignItems:'center',flexWrap:'wrap',mb:2}}>
        <TextField size="small" label="Search examples" value={exampleQuery} onChange={e=>setExampleQuery(e.target.value)} sx={{minWidth:{xs:'100%',sm:260}}}/>
        <FormControlLabel control={<Switch checked={hideHindi} onChange={e=>setHideHindi(e.target.checked)}/>} label="Hide Hindi"/>
        {['All','Affirmative','Negative','Interrogative','WH Question','Daily Conversation'].map(x=><Chip key={x} label={x} color={filter===x?'primary':'default'} onClick={()=>setFilter(x)} clickable/>)}
      </Box>
      <TableContainer component={Paper} sx={{maxHeight:650}}>
        <Table stickyHeader size="small"><TableHead><TableRow><TableCell>No.</TableCell><TableCell>English Sentence</TableCell><TableCell>Hindi Meaning</TableCell><TableCell>Type</TableCell><TableCell align="right">Actions</TableCell></TableRow></TableHead>
          <TableBody>{filtered.map(e=><TableRow key={e.no}>
            <TableCell>{e.no}</TableCell><TableCell sx={{fontWeight:600}}>{e.english}</TableCell><TableCell>{hideHindi?'Hidden':e.hindi}</TableCell><TableCell><Chip label={e.type} size="small"/></TableCell>
            <TableCell align="right"><Tooltip title="Copy"><IconButton onClick={()=>copyText(e.english)}><ContentCopyIcon fontSize="small"/></IconButton></Tooltip><IconButton onClick={()=>toggleExample(e.no)} color={bookmarks.includes(`example:${tense.slug}:${e.no}`)?'secondary':'default'}><BookmarkIcon fontSize="small"/></IconButton></TableCell>
          </TableRow>)}</TableBody>
        </Table>
      </TableContainer>
    </Section>

    <Section id="section-7" title="Common Mistakes">
      <TableContainer component={Paper}><Table size="small"><TableHead><TableRow><TableCell>Incorrect</TableCell><TableCell>Correct</TableCell><TableCell>Explanation</TableCell></TableRow></TableHead><TableBody>{tense.mistakes.map((m,i)=><TableRow key={i}><TableCell color="error"><Typography color="error">✗ {m[0]}</Typography></TableCell><TableCell><Typography color="success.main">✓ {m[1]}</Typography></TableCell><TableCell>{m[2]}<br/><Typography variant="body2" color="text.secondary">{m[3]}</Typography></TableCell></TableRow>)}</TableBody></Table></TableContainer>
    </Section>

    <Section id="section-8" title="Comparison with Other Tenses">
      <Paper sx={{p:3}}><Typography>{tense.comparison}</Typography></Paper>
    </Section>
    <Box sx={{display:'flex',justifyContent:'space-between',mt:4}}>
      {prev?<Button component={Link} to={`/tense/${prev.slug}`} startIcon={<ArrowBackIcon/>}>Previous: {prev.name}</Button>:<span/>}
      {next?<Button component={Link} to={`/tense/${next.slug}`} endIcon={<ArrowForwardIcon/>}>Next: {next.name}</Button>:<span/>}
    </Box>
    <IconButton onClick={()=>window.scrollTo({top:0,behavior:'smooth'})} sx={{position:'fixed',right:24,bottom:24,bgcolor:'primary.main',color:'white','&:hover':{bgcolor:'primary.dark'}}}><ExpandLessIcon/></IconButton>
  </PageWrap>;
}

function Section({id,title,children,compact=false}){return <Box id={id} sx={{mb:compact?3:5,scrollMarginTop:'80px'}}><Typography variant="h4" sx={{fontSize:compact?{xs:'1.5rem',md:'1.8rem'}:{xs:'1.7rem',md:'2.2rem'},mb:compact?1:2}}>{title}</Typography>{children}</Box>;}

function RuleCard({rule}) {
  return <Paper sx={{p:2,height:'100%',borderLeft:'4px solid',borderColor:'secondary.main'}}>
    <Typography fontWeight={800}>{rule[0]}</Typography><Typography color="text.secondary">{rule[1]}</Typography>
    <Typography sx={{mt:1}}><b>{rule[2]}</b></Typography><Typography color="text.secondary">{rule[3]}</Typography>
  </Paper>;
}

const quizData = tenses.map((t,i)=>[
  {q:`Choose the correct structure for ${t.name}.`,options:[t.formulaAff,t.formulaNeg,'Subject + has + gone','Subject + is + going'],answer:0,why:`The formula ${t.formulaAff} is used for affirmative ${t.name} sentences.`,hi:`${t.hindiName} में affirmative वाक्य का सही सूत्र ${t.formulaAff} है।`},
  {q:`Which helping-verb pattern belongs to ${t.name}?`,options:[t.table[0][1]+' '+t.table[0][2],'was + V1','did + V3','is + V2'],answer:0,why:`This tense uses ${t.table[0][1]} in its basic verb pattern.`,hi:`यह tense ${t.table[0][1]} वाले verb pattern का उपयोग करता है।`},
  {q:`Translate this idea into English: "${t.hindiName} में एक सरल वाक्य बनाएँ।"`,options:[examplesByTense[t.slug][i%10].english,'I was went yesterday.','She have working.','He did went.'],answer:0,why:'The first option follows the target tense and a natural daily situation.',hi:'पहला विकल्प लक्ष्य काल और दैनिक स्थिति के अनुसार सही है।'},
  {q:`Which word most strongly matches ${t.name}?`,options:t.timeExpressions.slice(0,4).map(x=>x[0]).concat(['Sometimes'])[0]?['Yesterday','Soon','Now','Already','Sometimes']:[] ,answer:0,why:`A common time expression for this tense is ${t.timeExpressions[0][0]}.`,hi:`इस tense का सामान्य समय सूचक ${t.timeExpressions[0][1]} है।`}
]);

function Practice(){
  const {slug}=useParams();
  const [activeSet,setActiveSet]=useState(slug||'mixed');
  const [index,setIndex]=useState(0);
  const [selected,setSelected]=useState(null);
  const [score,setScore]=useState(0);
  const [finished,setFinished]=useState(false);

  const mixed = tenses.flatMap((t,i)=>quizData[i]).slice(0,24);
  const questions=activeSet==='mixed'?mixed:(quizData[tenses.findIndex(t=>t.slug===activeSet)]||quizData[0]);
  const restart=(set=activeSet)=>{setActiveSet(set);setIndex(0);setSelected(null);setScore(0);setFinished(false);};
  const choose=(optionIndex)=>{if(selected!==null)return;setSelected(optionIndex);if(optionIndex===questions[index].answer)setScore(s=>s+1);};
  const next=()=>{if(index===questions.length-1)setFinished(true);else{setIndex(i=>i+1);setSelected(null);} };

  return <PageWrap title="Practice Exercises" subtitle="Multiple-choice quizzes for all 12 tenses">
    <Box sx={{display:'flex',gap:1,flexWrap:'wrap',mb:3}}>
      <Chip label="Mixed tense quiz" color={activeSet==='mixed'?'primary':'default'} onClick={()=>restart('mixed')} clickable/>
      {tenses.map(t=><Chip key={t.slug} label={t.name.replace(' Tense','')} color={activeSet===t.slug?'primary':'default'} onClick={()=>restart(t.slug)} clickable/>)}
    </Box>
    {finished?<Card sx={{maxWidth:700,mx:'auto',p:3,textAlign:'center'}}><Typography variant="h4">Quiz Complete</Typography><Typography variant="h2" color="primary" sx={{my:2}}>{score}/{questions.length}</Typography><Button variant="contained" onClick={()=>restart(activeSet)}>Restart Quiz</Button></Card>:
    <Card sx={{maxWidth:700,mx:'auto',p:{xs:2,md:4}}}>
      <Typography color="text.secondary">Question {index+1} of {questions.length}</Typography>
      <Typography variant="h5" sx={{my:2}}>{questions[index].q}</Typography>
      <Box sx={{display:'grid',gap:1.5}}>
        {questions[index].options.map((o,i)=><Button key={o} variant={selected===null?'outlined':i===questions[index].answer?'contained':selected===i?'contained':'outlined'}
          color={selected!==null&&i!==questions[index].answer&&selected===i?'error':undefined} onClick={()=>choose(i)} sx={{justifyContent:'flex-start',textTransform:'none',p:1.5}}>
          {String.fromCharCode(65+i)}. {o}
        </Button>)}
      </Box>
      <Collapse in={selected!==null}><Paper sx={{p:2,mt:2,bgcolor:selected===questions[index].answer?'success.light':'error.light'}}>
        <Typography fontWeight={800}>{selected===questions[index].answer?'Correct!':'Incorrect'}</Typography>
        <Typography>{questions[index].why}</Typography><Typography color="text.secondary">{questions[index].hi}</Typography>
      </Paper></Collapse>
      {selected!==null&&<Box sx={{textAlign:'right',mt:2}}><Button variant="contained" onClick={next}>{index===questions.length-1?'See Score':'Next Question'}</Button></Box>}
    </Card>}
  </PageWrap>;
}

function Bookmarks({onNotify}){
  const [keys,setKeys]=useState(()=>readJson('tenseBookmarks',[]));
  const remove=(key)=>{const next=keys.filter(k=>k!==key);setKeys(next);saveJson('tenseBookmarks',next);onNotify('Bookmark removed');};
  const rows=keys.map(key=>{
    const parts=key.split(':');
    const tense=tenses.find(t=>t.slug===parts[1]);
    if(parts[0]!=='example'||!tense)return null;
    if(parts.length===2)return {key,title:tense.name,detail:tense.hindiName,slug:tense.slug};
    const ex=examplesByTense[tense.slug].find(e=>e.no===Number(parts[2]));
    return ex?{key,title:ex.english,detail:ex.hindi,slug:tense.slug}:null;
  }).filter(Boolean);
  return <PageWrap title="Bookmarks" subtitle="Saved tense lessons and example sentences">
    {rows.length===0?<Paper sx={{p:5,textAlign:'center'}}><BookmarkIcon sx={{fontSize:50,color:'text.disabled'}}/><Typography sx={{mt:1}}>No bookmarks yet.</Typography></Paper>:
    <Grid container spacing={2}>{rows.map(r=><Grid key={r.key} size={{xs:12,md:6}}><Card><CardContent sx={{display:'flex',justifyContent:'space-between',gap:2}}>
      <Box><Typography fontWeight={800}>{r.title}</Typography><Typography color="text.secondary">{r.detail}</Typography></Box>
      <Box><Button component={Link} to={`/tense/${r.slug}`} size="small">Open</Button><IconButton onClick={()=>remove(r.key)}><BookmarkIcon/></IconButton></Box>
    </CardContent></Card></Grid>)}</Grid>}
  </PageWrap>;
}

export default App;
