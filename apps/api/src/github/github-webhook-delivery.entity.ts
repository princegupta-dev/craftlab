import { Column, Entity, PrimaryGeneratedColumn, Unique } from 'typeorm';

@Entity({ name: 'github_webhook_deliveries' })
@Unique('uq_github_webhook_deliveries_delivery_id', ['deliveryId'])
export class GithubWebhookDelivery {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @Column({ name: 'delivery_id', type: 'varchar', length: 200 }) deliveryId!: string;
  @Column({ type: 'varchar', length: 100 }) event!: string;
  @Column({ type: 'varchar', length: 20, default: 'received' }) status!: 'received' | 'processed' | 'ignored' | 'failed';
  @Column({ name: 'received_at', type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' }) receivedAt!: Date;
}
