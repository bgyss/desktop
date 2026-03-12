// Copyright (c) 2016-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import os from 'os';
import path from 'path';

import {app, Notification} from 'electron';
import {v4 as uuid} from 'uuid';

import Utils from 'common/utils/util';

const assetsDir = path.resolve(app.getAppPath(), 'assets');
const appIconURL = path.resolve(assetsDir, 'appicon_48.png');

export class AgentTaskNotification extends Notification {
    uId: string;
    taskId: string;
    url: string;

    constructor(title: string, body: string, taskId: string, url: string) {
        const options: Electron.NotificationConstructorOptions = {
            title,
            body,
            silent: false,
            icon: appIconURL,
            urgency: 'normal',
        };
        if (process.platform === 'darwin' || (process.platform === 'win32' && Utils.isVersionGreaterThanOrEqualTo(os.release(), '10.0'))) {
            Reflect.deleteProperty(options, 'icon');
        }
        super(options);
        this.uId = uuid();
        this.taskId = taskId;
        this.url = url;
    }
}
