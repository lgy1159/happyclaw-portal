import { get, post, put, del } from './client'
import type { Channel, ChannelGroup, UsagePoint } from '@/types/pool'

const BASE = '/api/pool'

/** 获取渠道列表 */
export function fetchChannels(): Promise<Channel[]> {
  return get<Channel[]>(`${BASE}/channels`)
}

/** 创建渠道 */
export function createChannel(data: Partial<Channel>): Promise<Channel> {
  return post<Channel>(`${BASE}/channels`, data)
}

/** 更新渠道 */
export function updateChannel(id: string, data: Partial<Channel>): Promise<Channel> {
  return put<Channel>(`${BASE}/channels/${id}`, data)
}

/** 删除渠道 */
export function deleteChannel(id: string): Promise<void> {
  return del(`${BASE}/channels/${id}`)
}

/** 获取渠道组 */
export function fetchChannelGroups(): Promise<ChannelGroup[]> {
  return get<ChannelGroup[]>(`${BASE}/channel-groups`)
}

/** 获取用量统计 */
export function fetchUsage(params?: {
  channelId?: string
  days?: number
}): Promise<UsagePoint[]> {
  const query = new URLSearchParams()
  if (params?.channelId) query.set('channelId', params.channelId)
  if (params?.days) query.set('days', String(params.days))
  return get(`${BASE}/usage?${query}`)
}
