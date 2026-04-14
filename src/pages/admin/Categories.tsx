import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react';
import type { ICategory, TCategory } from '../../interface/category';
import { Button, Form, Input, message, Modal, Popconfirm, Table } from 'antd';

const Categories = () => {
    const [isModalOpen, setIsModalOpen] = React.useState(false);
    const [editingCategory, setEditingCategory] = React.useState<ICategory | null>(null);
    const [form] = Form.useForm();
    const queryClient = useQueryClient();
    const { data, isLoading } = useQuery<ICategory[]>({
        queryKey: ['categories'],
        queryFn: async () => {
            const { data } = await axios.get('http://localhost:3000/categories');
            return data;
        },

    })
    const addMutation = useMutation({
        mutationFn: async (categoryData: TCategory) => {
            const { data } = await axios.post('http://localhost:3000/categories', categoryData);
            return data;
        },
        onSuccess: () => {
            message.success('Thêm danh mục thành công');
            queryClient.invalidateQueries({ queryKey: ['categories'] });
            setIsModalOpen(false);
            form.resetFields();
        },
        onError: () => {
            message.error('Thêm danh mục thất bại');
        },
    })
    const updateMutation = useMutation({
        mutationFn: async ({ id, ...categoryData }: ICategory) => {
            const { data } = await axios.put(`http://localhost:3000/categories/${id}`, categoryData);
            return data;
        },
        onSuccess: () => {
            message.success('Cập nhật danh mục thành công');
            queryClient.invalidateQueries({ queryKey: ['categories'] });
            setIsModalOpen(false);
            setEditingCategory(null);
            form.resetFields();
        },
        onError: () => {
            message.error('Cập nhật danh mục thất bại');
        },
    })
    const deleteMutation = useMutation({
        mutationFn: async (id: number) => {
            await axios.delete(`http://localhost:3000/categories/${id}`);
            return id;
        },
        onSuccess: () => {
            message.success('Xóa danh mục thành công');
            queryClient.invalidateQueries({ queryKey: ['categories'] });
        },
        onError: () => {
            message.error('Xóa danh mục thất bại');
        },
    })
    const handleSubmit = (values: TCategory) => {
        if (editingCategory) {
            updateMutation.mutate({ id: editingCategory.id, ...values });
        } else {
            addMutation.mutate(values);
        }
    };
    const handleEdit = (category: ICategory) => {
        setEditingCategory(category);
        form.setFieldsValue(category);
        setIsModalOpen(true);
    };
    const handleDelete = (id: number) => {
        deleteMutation.mutate(id);
    };
    const columns = [
        {
            title: 'STT',
            key: 'stt',
            render: (_: any, __: any, index: number) => index + 1,
        },
        {
            title: 'Tên danh mục',
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: 'Thao tác',
            key: 'action',
            render: (_: any, record: ICategory) => (
                <div className='flex gap-2'>
                    <Button type="primary" onClick={() => handleEdit(record)}>
                        Sửa
                    </Button>
                    <Popconfirm
                        title="Xóa danh mục"
                        description="Bạn có chắc chắn muốn xóa danh mục này?"
                        onConfirm={() => handleDelete(record.id)}
                        okText="Đồng ý"
                        cancelText="Hủy"
                    >
                        <Button danger>Xóa</Button>
                    </Popconfirm>
                </div>
            )
        }
    ];



    return (
        <div>
            <div className='flex flex-col  justify-between items-center mb-5' >
                <div className='flex flex-row py-10 w-full justify-between '>
                    <h1 className="text-2xl uppercase">Quản lý danh mục</h1>
                    <Button type="primary" onClick={() => {
                        setEditingCategory(null);
                        form.resetFields();
                        setIsModalOpen(true);
                    }}>
                        Thêm danh mục
                    </Button>
                </div>
                <Table
                    rowKey="id"
                    dataSource={data}
                    columns={columns}
                    loading={isLoading}
                />
                <Modal
                    title={editingCategory ? 'Cập nhật danh mục' : 'Thêm danh mục'}
                    open={isModalOpen}
                    onCancel={() => {
                        setIsModalOpen(false);
                        setEditingCategory(null);
                        form.resetFields();
                    }}
                    footer={null}
                >

                    <Form
                        form={form}
                        layout="vertical"
                        onFinish={handleSubmit}
                    >

                        <Form.Item
                            label="Tên danh mục"
                            name="name"
                            rules={[
                                { required: true, message: 'Vui lòng nhập tên danh mục' },
                                { min: 2, message: 'Tên danh mục phải có ít nhất 2 ký tự' },
                                { max: 50, message: 'Tên danh mục không được quá 50 ký tự' }
                            ]}
                        >
                            <Input placeholder="Nhập tên danh mục" />
                        </Form.Item>
                        <Form.Item>
                            <div className="flex justify-end gap-2">
                                <Button onClick={() => setIsModalOpen(false)}>Hủy</Button>
                                <Button type="primary" htmlType="submit">
                                    {editingCategory ? 'Cập nhật' : 'Thêm mới'}
                                </Button>
                            </div>
                        </Form.Item>
                    </Form>
                </Modal>

            </div>
        </div >
    )
}

export default Categories
