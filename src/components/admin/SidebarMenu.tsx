import { DashboardFilled, FolderOutlined, ProductOutlined, SettingFilled, UserOutlined } from '@ant-design/icons';
import { Menu, type MenuProps } from 'antd';
import React from 'react'
import { useNavigate } from 'react-router-dom';

const SidebarMenu = () => {
    type MenuItem = Required<MenuProps>['items'][number];
    function getItem(
        label: React.ReactNode,
        key: React.Key,
        icon?: React.ReactNode,
        children?: MenuItem[],
    ): MenuItem {
        return {
            key,
            icon,
            children,
            label,
        } as MenuItem;
    }
    const items: MenuItem[] = [
        getItem('Dashboard', 'sub1', <DashboardFilled />),

        getItem('Quản lý sản phẩm', 'sub2', <ProductOutlined />, [
            getItem('Danh sách sản phẩm', 'products'),
            getItem('Thêm mới sản phẩm', 'products/add'),
        ]),
        getItem('Quản lý danh mục', '/admin/categories', <FolderOutlined />),
        getItem('Quản lý người dùng', '/admin/users', <UserOutlined />),
        getItem('Cài đặt', '/admin/settings', <SettingFilled />),
    ];

    const navigate = useNavigate()

    const handleClickMenu = ({ key }: any) => {
        navigate(key)
    }
    return (
        <Menu onClick={handleClickMenu} theme="dark" defaultSelectedKeys={['sub1']} mode="inline" items={items} />
    )
}

export default SidebarMenu