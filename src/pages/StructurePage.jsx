import { Alert, Box, Card, CardContent, Chip, Grid, Paper, Typography } from '@mui/material';
import { grammarStructures } from '../data/structureData';

export default function StructurePage() {
  return (
    <Box sx={{ p: { xs: 2, sm: 3, md: 5 }, maxWidth: 1500, mx: 'auto' }}>
      {grammarStructures.map((structure) => (
        <Box component="article" key={structure.id} sx={{ mb: 5 }}>
          <Typography variant="h3" sx={{ fontSize: { xs: '2rem', md: '2.7rem' }, mb: 1 }}>
            {structure.title} – {structure.subtitle}
          </Typography>
          <Paper sx={{ p: { xs: 2.5, md: 3 }, mb: 4, borderLeft: '4px solid', borderColor: 'primary.main' }}>
            <Typography>{structure.introduction}</Typography>
          </Paper>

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
        </Box>
      ))}
    </Box>
  );
}
