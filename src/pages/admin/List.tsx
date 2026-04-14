import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'
import type { IProduct } from '../../interface/product'
import { Button, message, Popconfirm, Table, Tag } from 'antd'
import { useNavigate } from 'react-router-dom'
const API_URL = 'http://localhost:3000';

const Products = () => {
  const { data: products, isLoading, error } = useQuery<IProduct[]>({
    queryKey: ['products'],
    queryFn: async () => {
      const { data } = await axios.get(`http://localhost:3000/products`);
      console.log('Products in admin:', data);
      return data;
    },
  });
  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const { data } = await axios.get(`http://localhost:3000/categories`);
      return data;
    },
  });
  const queryclient = useQueryClient()
  if (error) {
    return (
      <div className="text-center text-red-500 p-10">
        <h2>Lỗi kết nối!</h2>
        <p>Vui lòng chạy: npx json-server db.json --port 3000</p>
      </div>
    );
  }
  const getCategoryName = (categoryId: number) => {
    const category = categories?.find((c: any) => c.id === categoryId);
    return category?.name || 'Chưa phân loại';
  };

  const mutation = useMutation({
    mutationFn: async (id: number) => {
      await axios.delete(`${API_URL}/products/${id}`);
      return id;
    },


    onSuccess: () => {
      message.success('Xóa thành công');
      queryclient.invalidateQueries({ queryKey: ['products'] });
    },
    onError: () => {
      message.error("Xóa thất bại")
    }
  })
  const navigate = useNavigate()
  const columns = [
    {
      title: 'STT',
      dataIndex: 'key',
      key: 'key',
      render: (_: any, __: any, index: number) => index + 1
    },
    {
      title: 'Ảnh sản phẩm',
      dataIndex: 'image',
      key: 'image',
      render: (image: string) => (
        <img width={90} src={image} />
      )
    },
    {
      title: 'Tên sản phẩm',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Giá tiền',
      dataIndex: 'price',
      key: 'price',
      render: (price: number) => `${price.toLocaleString('vi-VN')}đ`,
    },
    {
      title: 'Danh mục',
      dataIndex: 'categoryId',
      key: 'categoryId',
      render: (categoryId: number) => <Tag color="blue">{getCategoryName(categoryId)}</Tag>,
    },
    {
      title: 'Action',
      dataIndex: 'id',
      key: 'id',
      render: (_: any, record: IProduct) => (

        <div className='flex gap-2'>
          <Button onClick={() => navigate(`/admin/products/edit/${record.id}`)}>
            Sửa
          </Button>
          <Popconfirm
            title="Xóa sản phẩm"
            description="Bạn thực sự muốn xóa"
            onConfirm={() => mutation.mutate(record.id)}
            okText="Đồng ý"
            cancelText="Hủy"
          >
            <Button danger>Xóa</Button>
          </Popconfirm>
        </div>
      )
    },
  ];

  return (
    <div>
      <div className="flex justify-between mb-5">
        <h1 className="text-2xl uppercase">Danh sách sản phẩm</h1>
        <Button type="primary" onClick={() => navigate('/admin/products/add')}>
          Thêm sản phẩm
        </Button>
      </div>
      {products && products.length === 0 ? (
        <div className="text-center text-gray-500 py-10">Chưa có sản phẩm nào</div>
      ) : (
        <Table rowKey="id" dataSource={products} columns={columns} loading={isLoading} />
      )}

    </div>
  )
}

export default Products