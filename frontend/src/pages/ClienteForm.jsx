import { useForm, Controller } from 'react-hook-form';

import {
    TextField,
    Button,
    Box,
    InputLabel
} from '@mui/material';

import {
    PhotoCamera as PhotoCameraIcon
} from '@mui/icons-material';

import { useNavigate } from 'react-router-dom';

import PageLayout from "../components/common/PageLayout";

import { useValidationRules } from '../hooks/useValidationRules';

import { useMasks } from '../hooks/useMasks';
const { applyCpfMask, cleanCpf, applyPhoneMask, cleanPhone, applyCepMask, cleanCep } = useMasks();

const ClienteForm = () => {

    const {
        control,
        handleSubmit,
        formState: { errors }
    } = useForm();

    const validationRules = useValidationRules();

    const navigate = useNavigate();

    const onSubmit = (data) => {
        console.log("Dados do cliente:", data);
    };

    const handleFileChange = (event) => {

        const file = event.target.files[0];

        if (file) {
            console.log("Arquivo selecionado:", file);
        }
    };

    const handleCancel = () => {
        navigate('/clientes');
    };

    return (

        <PageLayout title="Dados Cliente">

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
                {/* Telefone */}
                <Controller
                    name="telefone"
                    control={control}
                    rules={validationRules.telefone}
                    defaultValue=""
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="Telefone"
                            fullWidth
                            margin="normal"
                            error={!!errors.telefone}
                            helperText={errors.telefone?.message}
                            onChange={(e) => {
                                const value = cleanPhone(e.target.value);
                                field.onChange(value);
                            }}
                            value={field.value ? applyPhoneMask(field.value) : ''}
                            inputprops={{ maxLength: 15 }}
                        />
                    )}
                />

                {/* CEP */}
                <Controller
                    name="cep"
                    control={control}
                    rules={validationRules.cep}
                    defaultValue=""
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="CEP"
                            fullWidth
                            margin="normal"
                            error={!!errors.cep}
                            helperText={errors.cep?.message}
                            onChange={(e) => {
                                const value = cleanCep(e.target.value);
                                field.onChange(value);
                            }}
                            value={field.value ? applyCepMask(field.value) : ''}
                            inputProps={{ maxLength: 9 }}
                        />
                    )}
                />

                {/* Foto */}
                <Box sx={{ mt: 2, mb: 2 }}>

                    <InputLabel
                        htmlFor="foto-upload"
                        sx={{ mb: 1 }}
                    >
                        Foto do Cliente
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

export default ClienteForm;