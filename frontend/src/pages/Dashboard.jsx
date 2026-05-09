import {
    Typography,
    Box
} from "@mui/material";
import PageLayout from "../components/common/PageLayout";
const Dashboard = () => {
    return (
        <PageLayout title="Dashboard" maxWidth="xl">
            <Box sx={{ mb: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Box sx={{ width: 100, height: 100, borderRadius: 2, overflow: 'hidden', backgroundColor: 'grey.100', mb: 2 }}>
                    <img src="/lele.jpeg" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, textAlign: 'center' }}>
                    Bem-vindo ao LLpastel!
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ textAlign: 'center' }}>
                    {`Data: ${new Date().toLocaleDateString('pt-BR', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                    })}`}
                </Typography>
            </Box>
        </PageLayout>
    );
};
export default Dashboard;