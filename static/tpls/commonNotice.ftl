<#assign tabs=["","project","queue","queue","quota","hive","cluster","project","chown","","queue","queue","","project","","hive"]>
<#assign subjects=["","申请新项目","申请新队列","申请修改队列","申请修改存储配额","申请新Hive库","申请开通新集群","加入项目","申请负责人变更","申请Hive表读权限","申请新队列","申请修改队列","申请Hive库读权限","申请开通测试功能","申请删除hive库","申请新Hive库"]>
<#assign url="${host}/main#/activity/platform/projectApproval/pending?tab=${tabs[orders[0].type]}">
<table border="0" cellpadding="0" cellspacing="0" width="100%" class="tb" style="table-layout: auto;">
    <tr>
        <td style="padding: 0 0 16px 0; font-size: 16px; color: #333333;" colspan="2">平台管理员 ：</td>
    </tr>
    <tr>
        <td style="padding: 0 0 24px 0; font-size: 16px; color: #333333;" colspan="2">
            <span>您好！ 您还有</span>
            <span style="color: #151515;">  ${total}  </span>
            <span>条申请待审批，请您尽快处理。</span>
        </td>
    </tr>
    <tr>
        <td align="left" style="padding-bottom: 32px;">
            <table border="0" cellpadding="0" cellspacing="0" style="table-layout: fixed; width: 100%; border: 1px solid #f5f5f5;">
                <thead>
                    <tr align="left" style="background-color: #f5f5f5; font-size: 14px; color: #666666;">
                        <th style="font-weight:normal; padding: 3px 8px 3px 8px;">主题</th>
                        <th style="font-weight:normal; padding: 3px 8px 3px 8px;">待审批申请</th>
                    </tr>
                </thead>
                <tbody>
                    <#list orders as row>
                    <tr style="font-size: 14px; color: #333333;">
                        <td style="border-bottom: 1px solid #f5f5f5; padding: 12px 8px 12px 8px;">${subjects[row.type]}</td>
                        <td style="border-bottom: 1px solid #f5f5f5; padding: 12px 8px 12px 8px;">${row.count}</td>
                    </tr>
                    </#list>
                </tbody>
            </table>
        </td>
    </tr>
</table>
