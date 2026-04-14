import { useMutation } from '@tanstack/react-query';
import { Button, Checkbox, Input, message } from 'antd';
import axios from 'axios';
import React from 'react'
import { Form, useNavigate } from 'react-router-dom'
import type { AddUser } from '../interface/user';

function Register() {
    const nav=useNavigate();
    const mutation = useMutation({
        mutationFn:async(value)=>{
            const {data} = await axios.post("http://localhost:3000/register",value)
            return data
        },
        onSuccess:(data)=>{
            console.log(data)
            message.success("đăng kí thành công")
            nav("/login")
        },
        onError:(err)=>{
            console.log(err)
            message.error("đăng kí thất bại")
        }
    })
    const onFinish = (value:AddUser)=>{
        mutation.mutate(value)
    }

  return (
   <div>
      <h1>Register</h1>
      <Form
    name="basic"
    labelCol={{ span: 8 }}
    wrapperCol={{ span: 16 }}
    style={{ maxWidth: 600 }}
    initialValues={{ remember: true }}
    onFinish={onFinish}
    autoComplete="off"
  >
    <Form.Item<AddUser>
      label="Email"
      name="email"
      rules={[{ required: true, message: 'Please input your username!' }]}
    >
      <Input />
    </Form.Item>

    <Form.Item<AddUser>
      label="Password"
      name="password"
      rules={[{ required: true, message: 'Please input your password!' }]}
    >
      <Input.Password />
    </Form.Item>

    <Form.Item name="remember" valuePropName="checked" label={null}>
      <Checkbox>Remember me</Checkbox>
    </Form.Item>

    <Form.Item label={null}>
      <Button type="primary" htmlType="submit">
        Submit
      </Button>
    </Form.Item>
  </Form>
    </div>
  )
}

export default Register
