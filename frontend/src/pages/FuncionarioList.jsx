import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, Card, CardContent, Typography, Box, Divider, Avatar } from '@mui/material';
import { FiberNew } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import PageLayout from "../components/common/PageLayout";
import ActionButtons from "../components/common/ActionButtons";

function FuncionarioList() {

    const navigate = useNavigate();

    const funcionarios = [
        {
            id: 1,
            nome: 'Carlos Silva',
            cpf: '123.456.789-00',
            cargo: 'Garçom',
            foto: '/src/assets/react.svg'
        },
        {
            id: 2,
            nome: 'Mariana Souza',
            cpf: '987.654.321-00',
            cargo: 'Caixa',
            foto: '/src/assets/vite.svg'
        },
        {
            id: 3,
            nome: 'João Pedro',
            cpf: '111.222.333-44',
            cargo: 'Cozinheiro',
            foto: '/src/assets/hero.png'
        }
    ];

    const actions = (
        <Button
            variant="contained"
            color="primary"
            onClick={() => navigate('/funcionario')}
            startIcon={<FiberNew />}
            sx={{ fontWeight: 600, px: 2, py: 1 }}
        >
            Novo
        </Button>
    );

    const handleView = (funcionario) =>
        console.log("Visualizar funcionário:", funcionario);

    const handleEdit = (funcionario) =>
        navigate(`/funcionario/${funcionario.id}`);

    const handleDelete = (funcionario) =>
        console.log("Excluir funcionário:", funcionario);

    const columns = [
        { field: 'id', headerName: 'ID' },
        { field: 'nome', headerName: 'Nome' },
        { field: 'cpf', headerName: 'CPF' },
        { field: 'cargo', headerName: 'Cargo' },
        {
            field: 'actions',
            headerName: 'Ações',
            renderCell: (params) => (
                <ActionButtons
                    onView={handleView}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    item={params.row}
                />
            )
        }
    ];

    // Desktop
    const renderDesktopRow = (funcionario) => (
        <TableRow key={funcionario.id} hover>

            <TableCell>{funcionario.id}</TableCell>

            <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar src={funcionario.foto} />
                    <Typography sx={{ fontWeight: 500 }}>
                        {funcionario.nome}
                    </Typography>
                </Box>
            </TableCell>

            <TableCell>{funcionario.cpf}</TableCell>

            <TableCell>
                <Typography
                    sx={{
                        fontWeight: 600,
                        color: 'primary.main'
                    }}
                >
                    {funcionario.cargo}
                </Typography>
            </TableCell>

            <TableCell>
                <ActionButtons
                    onView={handleView}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    item={funcionario}
                />
            </TableCell>

        </TableRow>
    );

    // Mobile
    const renderMobileCard = (funcionario) => (
        <Card key={funcionario.id} sx={{ mb: 2, elevation: 2 }}>

            <CardContent sx={{ p: 2 }}>

                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        mb: 2
                    }}
                >

                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 2
                        }}
                    >

                        <Avatar
                            src={funcionario.foto}
                            sx={{ width: 60, height: 60 }}
                        />

                        <Box>
                            <Typography
                                variant="h6"
                                sx={{
                                    fontSize: '1.1rem',
                                    fontWeight: 600
                                }}
                            >
                                {funcionario.nome}
                            </Typography>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                ID: {funcionario.id}
                            </Typography>
                        </Box>

                    </Box>

                </Box>

                <Divider sx={{ mb: 2 }} />

                <Box sx={{ mb: 2 }}>

                    <Box sx={{ mb: 1 }}>
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            gutterBottom
                        >
                            CPF:
                        </Typography>

                        <Typography
                            variant="body2"
                            sx={{ fontWeight: 500 }}
                        >
                            {funcionario.cpf}
                        </Typography>
                    </Box>

                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center'
                        }}
                    >

                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            Cargo:
                        </Typography>

                        <Typography
                            variant="body2"
                            sx={{
                                fontWeight: 600,
                                color: 'primary.main'
                            }}
                        >
                            {funcionario.cargo}
                        </Typography>

                    </Box>

                </Box>

                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'flex-end'
                    }}
                >

                    <ActionButtons
                        item={funcionario}
                        onView={handleView}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />

                </Box>

            </CardContent>

        </Card>
    );

    return (
        <PageLayout title="Funcionários" actions={actions}>

            {/* Desktop */}
            <Box sx={{ display: { xs: 'none', md: 'block' } }}>

                <TableContainer component={Paper}>

                    <Table>

                        <TableHead>
                            <TableRow>

                                {columns.map((column, index) => (
                                    <TableCell
                                        key={index}
                                        sx={{ fontWeight: 600 }}
                                    >
                                        {column.headerName}
                                    </TableCell>
                                ))}

                            </TableRow>
                        </TableHead>

                        <TableBody>
                            {funcionarios.map((funcionario) =>
                                renderDesktopRow(funcionario)
                            )}
                        </TableBody>

                    </Table>

                </TableContainer>

            </Box>

            {/* Mobile */}
            <Box sx={{ display: { xs: 'block', md: 'none' } }}>

                {funcionarios.map((funcionario) =>
                    renderMobileCard(funcionario)
                )}

            </Box>

        </PageLayout>
    );
}

export default FuncionarioList;