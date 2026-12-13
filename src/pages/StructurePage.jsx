import { Alert, Box, Card, CardContent, Chip, Grid, Paper, Typography } from '@mui/material';
import { Link, useParams } from 'react-router-dom';
import { grammarStructures } from '../data/structureData';

export default function StructurePage() {
  const { structureId } = useParams();
  const selectedStructure = grammarStructures.find((structure) => structure.id === structureId)
    || grammarStructures[0];

  return (
    <Box sx={{ p: { xs: 2, sm: 3, md: 5 }, maxWidth: 1500, mx: 'auto' }}>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
        {grammarStructures.map((structure) => (
          <Chip
            key={structure.id}
            label={structure.displayTitle || structure.title}
            component={Link}
            to={`/structure/${structure.id}`}
            clickable
            color={structure.id === selectedStructure.id ? 'primary' : 'default'}
          />
        ))}
      </Box>
      {grammarStructures.map((structure) => (
        structure.id === selectedStructure.id && <Box component="article" key={structure.id} sx={{ mb: 5 }}>
          <Typography variant="h3" sx={{ fontSize: { xs: '2rem', md: '2.7rem' }, mb: 1 }}>
            {structure.displayTitle || `${structure.title} – ${structure.subtitle}`}
          </Typography>
          <Paper sx={{ p: { xs: 2.5, md: 3 }, mb: 4, borderLeft: '4px solid', borderColor: 'primary.main' }}>
            {structure.introductionTitle && (
              <Typography variant="h5" fontWeight={800} sx={{ mb: 1 }}>
                {structure.introductionTitle}
              </Typography>
            )}
            <Typography sx={{ whiteSpace: 'pre-line' }}>
              {structure.definition || structure.introduction}
            </Typography>
          </Paper>

          {structure.formulas && (
            <Box sx={{ mb: 4 }}>
              <Typography variant="h4" sx={{ fontSize: { xs: '1.6rem', md: '2rem' }, mb: 2 }}>
                Sentence Structures (Formulas)
              </Typography>
              <Grid container spacing={2.5}>
                {structure.formulas.map((formula) => (
                  <Grid key={formula.number} size={{ xs: 12, md: 6 }}>
                    <Card sx={{ height: '100%' }}>
                      <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, mb: 2 }}>
                          <Chip label={formula.number} color="primary" />
                          <Typography variant="h6" component="h2" fontWeight={800}>
                            {formula.title}
                          </Typography>
                        </Box>
                        <Paper variant="outlined" sx={{ p: 1.5, mb: 2, bgcolor: 'action.hover' }}>
                          <Typography variant="body2" color="text.secondary" fontWeight={700}>
                            Formula
                          </Typography>
                          <Typography fontWeight={700}>{formula.formula}</Typography>
                        </Paper>
                        <Typography variant="body2" color="text.secondary" fontWeight={700}>
                          Example
                        </Typography>
                        <Typography>{formula.example}</Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

          {structure.examples && (
            <Box sx={{ mb: 4 }}>
              <Typography variant="h4" sx={{ fontSize: { xs: '1.6rem', md: '2rem' }, mb: 2 }}>
                Examples from Your Notebook
              </Typography>
              <Grid container spacing={2}>
                {structure.examples.map((example) => (
                  <Grid key={example.number} size={{ xs: 12, md: 6 }}>
                    <Paper variant="outlined" sx={{ p: 2, height: '100%' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label={example.number} color="primary" size="small" />
                        <Typography variant="body2" color="text.secondary">
                          {example.type}
                        </Typography>
                      </Box>
                      <Typography fontWeight={600}>{example.hindi}</Typography>
                      <Typography color="text.secondary">{example.english}</Typography>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

          {structure.grammarRules && (
            <Box sx={{ mb: 4 }}>
              <Typography variant="h4" sx={{ fontSize: { xs: '1.6rem', md: '2rem' }, mb: 2 }}>
                Important Grammar Rules
              </Typography>
              <Grid container spacing={2}>
                {structure.grammarRules.map((rule, index) => (
                  <Grid key={rule} size={{ xs: 12, md: 6 }}>
                    <Paper variant="outlined" sx={{ p: 2, height: '100%', display: 'flex', gap: 1.5 }}>
                      <Chip label={index + 1} color="primary" size="small" />
                      <Typography>{rule}</Typography>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

          {structure.scenarios && (
            <Grid container spacing={2.5}>
              {structure.scenarios.map((scenario) => (
                <Grid key={scenario.number} size={{ xs: 12, md: 6 }}>
                  <Card component="section" sx={{ height: '100%' }}>
                    <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
                      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, mb: 2 }}>
                        <Chip label={scenario.number} color="primary" />
                        <Box>
                          <Typography variant="h6" component="h2" fontWeight={800}>
                            {scenario.title}
                          </Typography>
                          <Typography color="text.secondary">{scenario.hindiMeaning}</Typography>
                        </Box>
                      </Box>

                      <Typography sx={{ mb: scenario.formula ? 2 : 2.5 }}>
                        {scenario.explanation}
                      </Typography>

                      {scenario.formula && (
                        <Paper variant="outlined" sx={{ p: 1.5, mb: 2.5, bgcolor: 'action.hover' }}>
                          <Typography variant="body2" color="text.secondary" fontWeight={700}>
                            Structure
                          </Typography>
                          <Typography fontWeight={700}>{scenario.formula}</Typography>
                        </Paper>
                      )}

                      {scenario.note && (
                        <Alert severity="info" sx={{ mb: 2.5 }}>{scenario.note}</Alert>
                      )}

                      <Typography variant="subtitle1" fontWeight={800} sx={{ mb: 1 }}>
                        Examples
                      </Typography>
                      <Box sx={{ display: 'grid', gap: 1 }}>
                        {scenario.examples.map((example, index) => (
                          <Paper key={`${scenario.number}-${index}`} variant="outlined" sx={{ p: 1.5 }}>
                            <Typography fontWeight={600}>{example.hindi}</Typography>
                            <Typography color="text.secondary">{example.english}</Typography>
                          </Paper>
                        ))}
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </Box>
      ))}
    </Box>
  );
}
