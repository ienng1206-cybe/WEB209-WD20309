import { Button, Form, Input, InputNumber, message, Select } from 'antd'
import React from 'react'
import type { IProduct, TProduct } from '../../interface/product'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'
import type { ICategory, TCategory } from '../../interface/category'

const ProductEdit = () => {
  const { id } = useParams()
  const { TextArea } = Input;
  const queryclient = useQueryClient()
  const navigate = useNavigate()
  const [form] = Form.useForm();


  const { data, isLoading } = useQuery<IProduct>({
    queryKey: ["products", id],
    queryFn: async () => {
      const { data } = await axios.get(`http://localhost:3000/products/${id}`)
      return data
    }
  })

  const { data: categories } = useQuery<ICategory[]>({
    queryKey: ['categories'],
    queryFn: async () => {
      const { data } = await axios.get('http://localhost:3000/categories');
      return data;
    },
  });
  const mutation = useMutation({
    mutationFn: async (productData: TProduct) => {
      const { data } = await axios.put(`http://localhost:3000/products/${id}`, productData)
      return data
    },
    onSuccess: (data: IProduct) => {
      message.success("Cập nhật thành công")
      queryclient.getQueryData(["products"]) &&
        queryclient.setQueryData(["products"], (olddata: IProduct[]) => olddata.map(item => (item.id == Number(id)) ? data : item))
      navigate('/admin/products')
    },
    onError: () => {
      message.error('Cập nhật thất bại');
    },
  })
  const onFinish = (productdata: TProduct) => {
    mutation.mutate(productdata)
  }
  if (isLoading) return <>Đang tải...</>

  return (
    <>
      <h1 className='text-center text-2xl uppercase mb-5'>Cập nhật sản phẩm</h1>
      <Form
        name="basic"
        labelCol={{ span: 8 }}
        wrapperCol={{ span: 16 }}
        style={{ maxWidth: 600 }}
        initialValues={data}
        onFinish={onFinish}
        autoComplete="off"
      >
        <Form.Item<TProduct>
          label="Tên sản phẩm"
          name="name"
          rules={[{ required: true, message: 'Tên không được để trống' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item<TProduct>
          label="Ảnh sản phẩm"
          name="image"
          rules={[{ required: true, message: 'Ảnh không được để trống' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item<TProduct>
          label="Giá tiền"
          name="price"
          rules={[
            { required: true, message: 'Giá không được để trống' },
            { required: true, message: 'Giá >= 1000', type: 'number', min: 1000 }
          ]}
        >
          <InputNumber />
        </Form.Item>

        <Form.Item<TProduct>
          label="Mô tả sản phẩm"
          name="description"
          rules={[
            { required: true, message: 'Mô tả không được để trống' },
            { min: 10, message: 'Mô tả phải có ít nhất 10 ký tự' }


          ]}
        >
          <TextArea rows={4} placeholder="Nhập mô tả sản phẩm" />
        </Form.Item>
        <Form.Item<TCategory>
          label="Danh mục"
          name="categoryId"
          rules={[{ required: true, message: 'Vui lòng chọn danh mục' }]}
        >
          <Select placeholder="Chọn danh mục">
            {categories?.map((category) => (
              <Select.Option key={category.id} value={category.id}>
                {category.name}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item label={null}>
          <Button type="primary" htmlType="submit">
            Cập nhật
          </Button>
        </Form.Item>
      </Form >
    </>
  )
}

export default ProductEdit