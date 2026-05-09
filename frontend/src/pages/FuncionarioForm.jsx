import { useForm, Controller } from 'react-hook-form';

import {
    TextField,
    Button,
    Box,
    InputLabel,
    MenuItem
} from '@mui/material';

import {
    PhotoCamera as PhotoCameraIcon
} from '@mui/icons-material';

import { useNavigate } from 'react-router-dom';

import PageLayout from "../components/common/PageLayout";

import { useValidationRules } from '../hooks/useValidationRules';

import { useMasks } from '../hooks/useMasks';
const { applyCpfMask, cleanCpf, applyPhoneMask, cleanPhone } = useMasks();

const FuncionarioForm = () => {

    const {
        control,
        handleSubmit,
        formState: { errors }
    } = useForm();

    const validationRules = useValidationRules();

    const navigate = useNavigate();

    const onSubmit = (data) => {
        console.log("Dados do funcionário:", data);
    };

    const handleFileChange = (event) => {

        const file = event.target.files[0];

        if (file) {
            console.log("Arquivo selecionado:", file);
        }
    };

    const handleCancel = () => {
        navigate('/funcionarios');
    };

    return (

        <PageLayout title="Dados Funcionário">

            <Box component="form" onSubmit={handleSubmit(onSubmit)}>

                {/* Nome */}
                <Controller
                    name="nome"
                    control={control}
                    defaultValue=""
                    rules={validationRules.nome}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="Nome"
                            fullWidth
                            margin="normal"
                            error={!!errors.nome}
                            helperText={errors.nome?.message}
                        />
                    )}
                />

                {/* CPF */}
                <Controller
                    name="cpf"
                    control={control}
                    rules={validationRules.cpf}
                    defaultValue=""
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="CPF"
                            fullWidth
                            margin="normal"
                            error={!!errors.cpf}
                            helperText={errors.cpf?.message}
                            onChange={(e) => {
                                const value = cleanCpf(e.target.value);
                                field.onChange(value);
                            }}
                            value={field.value ? applyCpfMask(field.value) : ''}
                            inputprops={{ maxLength: 14 }}
                        />
                    )}
                />

                {/* Matrícula */}
                <Controller
                    name="matricula"
                    control={control}
                    defaultValue=""
                    rules={validationRules.matricula}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="Matrícula"
                            fullWidth
                            margin="normal"
                            error={!!errors.matricula}
                            helperText={errors.matricula?.message}
                        />
                    )}
                />

                {/* Cargo */}
                <Controller
                    name="cargo"
                    control={control}
                    defaultValue=""
                    render={({ field }) => (
                        <TextField
                            {...field}
                            select
                            label="Cargo"
                            fullWidth
                            margin="normal"
                        >

                            <MenuItem value="Garçom">
                                Garçom
                            </MenuItem>

                            <MenuItem value="Caixa">
                                Caixa
                            </MenuItem>

                            <MenuItem value="Cozinheiro">
                                Cozinheiro
                            </MenuItem>

                            <MenuItem value="Administrador">
                                Administrador
                            </MenuItem>

                        </TextField>
                    )}
                />

                {/* Senha */}
                <Controller
                    name="senha"
                    control={control}
                    defaultValue=""
                    rules={validationRules.senha}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="Senha"
                            type="password"
                            fullWidth
                            margin="normal"
                            error={!!errors.senha}
                            helperText={errors.senha?.message}
                        />
                    )}
                />

                {/* Foto */}
                <Box sx={{ mt: 2, mb: 2 }}>

                    <InputLabel
                        htmlFor="foto-upload"
                        sx={{ mb: 1 }}
                    >
                        Foto do Funcionário
                    </InputLabel>

                    <input
                        id="foto-upload"
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        style={{ display: 'none' }}
                    />

                    <label htmlFor="foto-upload">

                        <Button
                            variant="outlined"
                            component="span"
                            startIcon={<PhotoCameraIcon />}
                            fullWidth
                        >
                            Selecionar Foto
                        </Button>

                    </label>

                </Box>

                {/* Botões */}
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'flex-end',
                        mt: 3
                    }}
                >

                    <Button
                        sx={{ mr: 1 }}
                        onClick={handleCancel}
                    >
                        Cancelar
                    </Button>

                    <Button
                        type="submit"
                        variant="contained"
                    >
                        Cadastrar
                    </Button>

                </Box>

            </Box>

        </PageLayout>
    );
};

export default FuncionarioForm;