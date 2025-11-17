"use client";
import React from 'react';
import { Tabs, Collapse, Typography, Space } from 'antd';
import { UserOutlined, SettingOutlined, QuestionCircleOutlined } from '@ant-design/icons';

const { Panel } = Collapse;
const { Title, Paragraph } = Typography;

const helpContent = (
  <Collapse defaultActiveKey={['1']} style={{ marginTop: 20 }}>
    <Panel header="FAQ 1: How do I update my profile information?" key="1">
      <Paragraph>
        Go to the Profile tab and click the Edit Profilebutton. You&apos;ll  be able to change your name, email, and other details there. Remember to save your changes!
      </Paragraph>
    </Panel>
    <Panel header="FAQ 2: What should I do if I forget my password?" key="2">
      <Paragraph>
        On the login page, click the Forgot Password? link. You will be prompted to enter your registered email address to receive a password reset link.
      </Paragraph>
    </Panel>
  </Collapse>
);

const items = [
  {
    key: '1',
    label: (
      <Space>
        <UserOutlined />
        Profile
      </Space>
    ),
    children: <Title level={4}>Your Profile Information</Title>,
  },
  {
    key: '2',
    label: (
      <Space>
        <SettingOutlined />
        Settings
      </Space>
    ),
    children: <Title level={4}>Application Settings</Title>,
  },
  {
    key: '3',
    label: (
      <Space>
        <QuestionCircleOutlined />
        Help
      </Space>
    ),
    children: (
      <>
        <Title level={4}>Frequently Asked Questions</Title>
        {helpContent}
      </>
    ),
  },
];

export default function LandingPage() {
  return (
    <div style={{ padding: 30, minHeight: '100vh' }}>
      <Title level={2}>Assignment 18: Tabs and Collapse (Landing Page)</Title>
      
      <Tabs 
        defaultActiveKey="1" 
        items={items} 
        type="card"
      />
    </div>
  );
}