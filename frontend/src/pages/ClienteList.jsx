import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Button,
    Card,
    CardContent,
    Typography,
    Box,
    Divider,
    Avatar
} from '@mui/material';

import { FiberNew } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

import PageLayout from "../components/common/PageLayout";
import ActionButtons from "../components/common/ActionButtons";

function ClienteList() {

    const navigate = useNavigate();

    const clientes = [
        {
            id: 1,
            nome: 'Ana Souza',
            cpf: '123.456.789-00',
            telefone: '(49) 99999-1111',
            foto: '/src/assets/react.svg'
        },
        {
            id: 2,
            nome: 'Carlos Oliveira',
            cpf: '987.654.321-00',
            telefone: '(49) 98888-2222',
            foto: '/src/assets/vite.svg'
        },
        {
            id: 3,
            nome: 'Fernanda Lima',
            cpf: '111.222.333-44',
            telefone: '(49) 97777-3333',
            foto: '/src/assets/hero.png'
        }
    ];

    const actions = (
        <Button
            variant="contained"
            color="primary"
            onClick={() => navigate('/cliente')}
            startIcon={<FiberNew />}
            sx={{ fontWeight: 600, px: 2, py: 1 }}
        >
            Novo
        </Button>
    );

    const handleView = (cliente) =>
        console.log("Visualizar cliente:", cliente);

    const handleEdit = (cliente) =>
        navigate(`/cliente/${cliente.id}`);

    const handleDelete = (cliente) =>
        console.log("Excluir cliente:", cliente);

    const columns = [
        { field: 'id', headerName: 'ID' },
        { field: 'nome', headerName: 'Nome' },
        { field: 'cpf', headerName: 'CPF' },
        { field: 'telefone', headerName: 'Telefone' },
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
    const renderDesktopRow = (cliente) => (
        <TableRow key={cliente.id} hover>

            <TableCell>{cliente.id}</TableCell>

            <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar src={cliente.foto} />

                    <Typography sx={{ fontWeight: 500 }}>
                        {cliente.nome}
                    </Typography>
                </Box>
            </TableCell>

            <TableCell>{cliente.cpf}</TableCell>

            <TableCell>
                <Typography
                    sx={{
                        fontWeight: 600,
                        color: 'primary.main'
                    }}
                >
                    {cliente.telefone}
                </Typography>
            </TableCell>

            <TableCell>
                <ActionButtons
                    onView={handleView}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    item={cliente}
                />
            </TableCell>

        </TableRow>
    );

    // Mobile
    const renderMobileCard = (cliente) => (
        <Card key={cliente.id} sx={{ mb: 2, elevation: 2 }}>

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
                            src={cliente.foto}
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
                                {cliente.nome}
                            </Typography>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                ID: {cliente.id}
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
                            {cliente.cpf}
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
                            Telefone:
                        </Typography>

                        <Typography
                            variant="body2"
                            sx={{
                                fontWeight: 600,
                                color: 'primary.main'
                            }}
                        >
                            {cliente.telefone}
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
                        item={cliente}
                        onView={handleView}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />

                </Box>

            </CardContent>

        </Card>
    );

    return (
        <PageLayout title="Clientes" actions={actions}>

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

                            {clientes.map((cliente) =>
                                renderDesktopRow(cliente)
                            )}

                        </TableBody>

                    </Table>

                </TableContainer>

            </Box>

            {/* Mobile */}
            <Box sx={{ display: { xs: 'block', md: 'none' } }}>

                {clientes.map((cliente) =>
                    renderMobileCard(cliente)
                )}

            </Box>

        </PageLayout>
    );
}

export default ClienteList;